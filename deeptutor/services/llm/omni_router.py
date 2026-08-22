"""
Omni Open-Source Free Model Router
==================================

Automated router that dynamically evaluates prompt intent and routes to the best-fitting
free open-source model from Hugging Face, ModelScope (魔搭), SiliconFlow, Zhipu GLM-Flash,
DashScope Qwen, and local open-source models in `D:\\Top-Model` / Ollama.
"""

from __future__ import annotations

from dataclasses import dataclass
import logging
import os
from typing import Any

from deeptutor.services.provider_registry import find_by_name

logger = logging.getLogger(__name__)


@dataclass
class FreeModelSpec:
    model: str
    provider_name: str
    base_url: str
    env_key: str
    is_local: bool = False
    context_window: int = 32768


# Free Tier & Open Source Model Registry
FREE_OPEN_SOURCE_MODELS: list[FreeModelSpec] = [
    # 1. ModelScope (Alibaba Open Source Hub)
    FreeModelSpec(
        model="Qwen/Qwen2.5-72B-Instruct",
        provider_name="modelscope",
        base_url="https://api-inference.modelscope.cn/v1",
        env_key="MODELSCOPE_API_KEY",
        context_window=131072,
    ),
    FreeModelSpec(
        model="deepseek-ai/DeepSeek-R1",
        provider_name="modelscope",
        base_url="https://api-inference.modelscope.cn/v1",
        env_key="MODELSCOPE_API_KEY",
        context_window=65536,
    ),
    FreeModelSpec(
        model="Qwen/Qwen2.5-Coder-32B-Instruct",
        provider_name="modelscope",
        base_url="https://api-inference.modelscope.cn/v1",
        env_key="MODELSCOPE_API_KEY",
        context_window=131072,
    ),

    # 2. SiliconFlow Free Tier
    FreeModelSpec(
        model="Qwen/Qwen2.5-7B-Instruct",
        provider_name="siliconflow",
        base_url="https://api.siliconflow.cn/v1",
        env_key="OPENAI_API_KEY",
        context_window=32768,
    ),
    FreeModelSpec(
        model="deepseek-ai/DeepSeek-V3",
        provider_name="siliconflow",
        base_url="https://api.siliconflow.cn/v1",
        env_key="OPENAI_API_KEY",
        context_window=65536,
    ),

    # 3. Zhipu AI GLM-4-Flash (100% Free Open Model)
    FreeModelSpec(
        model="glm-4-flash",
        provider_name="zhipu",
        base_url="https://open.bigmodel.cn/api/paas/v4",
        env_key="ZAI_API_KEY",
        context_window=128000,
    ),

    # 4. Hugging Face Inference API (Free Open Models)
    FreeModelSpec(
        model="Qwen/Qwen2.5-72B-Instruct",
        provider_name="huggingface",
        base_url="https://api-inference.huggingface.co/v1",
        env_key="HF_TOKEN",
        context_window=32768,
    ),
    FreeModelSpec(
        model="meta-llama/Llama-3.1-8B-Instruct",
        provider_name="huggingface",
        base_url="https://api-inference.huggingface.co/v1",
        env_key="HF_TOKEN",
        context_window=131072,
    ),

    # 5. Local Baseline (Ollama / vLLM / D:\Top-Model)
    FreeModelSpec(
        model="qwen2.5:7b",
        provider_name="ollama",
        base_url="http://localhost:11434/v1",
        env_key="",
        is_local=True,
        context_window=32768,
    ),
]


class OmniOpenSourceRouter:
    """Dynamic router selecting the optimal free open-source model per prompt intent."""

    def __init__(self, custom_models: list[FreeModelSpec] | None = None):
        self.models = custom_models or FREE_OPEN_SOURCE_MODELS

    def route(
        self,
        prompt: str,
        system_prompt: str = "",
        task_hint: str = "chat",
        preferred_provider: str | None = None,
    ) -> FreeModelSpec:
        """Analyze prompt characteristics and return the best fitting free model spec."""
        full_text = f"{system_prompt} {prompt}".lower()

        # 1. Math / Deep Reasoning / Complex Proofs
        is_reasoning = any(
            kw in full_text
            for kw in (
                "math", "proof", "solve", "theorem", "calculate", "derive", "reason",
                "logic", "equation", "integral", "derivative", "deep_solve"
            )
        )
        if is_reasoning or task_hint == "deep_solve":
            candidate = self._first_available([
                "deepseek-ai/DeepSeek-R1",
                "Qwen/Qwen2.5-72B-Instruct",
                "qwen2.5:7b",
            ])
            if candidate:
                return candidate

        # 2. Code Generation & Scripting
        is_coding = any(
            kw in full_text
            for kw in (
                "code", "python", "script", "func", "def ", "class ", "bug", "refactor",
                "html", "css", "javascript", "typescript", "execute", "run"
            )
        )
        if is_coding or task_hint in ("code_execution", "visualize"):
            candidate = self._first_available([
                "Qwen/Qwen2.5-Coder-32B-Instruct",
                "Qwen/Qwen2.5-7B-Instruct",
                "qwen2.5:7b",
            ])
            if candidate:
                return candidate

        # 3. Fast Chat / General Tutoring
        candidate = self._first_available([
            "glm-4-flash",
            "Qwen/Qwen2.5-7B-Instruct",
            "meta-llama/Llama-3.1-8B-Instruct",
            "qwen2.5:7b",
        ])
        if candidate:
            return candidate

        # Fallback to first configured spec
        return self.models[0]

    def _first_available(self, target_models: list[str]) -> FreeModelSpec | None:
        model_map = {m.model: m for m in self.models}
        for target in target_models:
            if target in model_map:
                spec = model_map[target]
                # Check environment key presence or local status
                if spec.is_local or not spec.env_key or os.environ.get(spec.env_key) or os.environ.get("HF_TOKEN"):
                    return spec
        return None

    def get_fallback_sequence(self, failed_model: str | None = None) -> list[FreeModelSpec]:
        """Construct prioritized fallback sequence across free tier & local models."""
        return [m for m in self.models if m.model != failed_model]


_OMNI_ROUTER: OmniOpenSourceRouter | None = None


def get_omni_router() -> OmniOpenSourceRouter:
    global _OMNI_ROUTER
    if _OMNI_ROUTER is None:
        _OMNI_ROUTER = OmniOpenSourceRouter()
    return _OMNI_ROUTER


__all__ = ["FreeModelSpec", "OmniOpenSourceRouter", "get_omni_router", "FREE_OPEN_SOURCE_MODELS"]
