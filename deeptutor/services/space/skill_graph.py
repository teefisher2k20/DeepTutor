"""Skill Mapping Knowledge Graph Service.

Constructs an auto-generated DAG of domain topic skills, calculating mastery
levels (0-100%) and prerequisite dependencies derived from user persona skills
and memory retention states.
"""

from __future__ import annotations

from dataclasses import dataclass, field
from pathlib import Path
import re
from typing import Any


@dataclass
class SkillNode:
    id: str
    name: str
    description: str
    mastery_percentage: float  # 0.0 to 100.0
    prerequisites: list[str] = field(default_factory=list)
    surface: str = "space"
    status: str = "in_progress"  # "locked" | "in_progress" | "mastered"


@dataclass
class SkillGraphEdge:
    source: str
    target: str
    relationship: str = "prerequisite_of"


class SkillGraphService:
    """Parses skill definitions and memory states into a mastery knowledge graph."""

    def __init__(self, skills_dir: Path | None = None):
        self.skills_dir = skills_dir

    def parse_skill_md(self, content: str, skill_id: str) -> SkillNode:
        """Parse frontmatter and headings from a SKILL.md document."""
        title_match = re.search(r"^#\s+(.+)$", content, re.MULTILINE)
        name = title_match.group(1).strip() if title_match else skill_id

        desc_match = re.search(r"(?:description|summary):\s*(.+)$", content, re.IGNORECASE | re.MULTILINE)
        description = desc_match.group(1).strip() if desc_match else "User-defined learning persona and capability."

        prereq_match = re.findall(r"prerequisites?:\s*\[(.*?)\]", content, re.IGNORECASE)
        prerequisites = []
        if prereq_match:
            prerequisites = [p.strip().strip("'\"") for p in prereq_match[0].split(",") if p.strip()]

        return SkillNode(
            id=skill_id,
            name=name,
            description=description,
            mastery_percentage=50.0,
            prerequisites=prerequisites,
        )

    def build_graph(
        self,
        skill_nodes: list[SkillNode],
        memory_states: dict[str, float] | None = None,
    ) -> dict[str, Any]:
        """Build graph JSON structure containing nodes and directed edges."""
        memory_states = memory_states or {}
        nodes_out = []
        edges_out = []

        for node in skill_nodes:
            # Recalculate mastery from memory state if available
            mastery = memory_states.get(node.id, node.mastery_percentage)
            status = "mastered" if mastery >= 85.0 else ("locked" if mastery < 20.0 else "in_progress")

            nodes_out.append(
                {
                    "id": node.id,
                    "name": node.name,
                    "description": node.description,
                    "mastery": round(mastery, 1),
                    "status": status,
                    "prerequisites": node.prerequisites,
                }
            )

            for prereq in node.prerequisites:
                edges_out.append(
                    {
                        "source": prereq,
                        "target": node.id,
                        "relationship": "prerequisite_of",
                    }
                )

        return {
            "nodes": nodes_out,
            "edges": edges_out,
            "summary": {
                "total_skills": len(nodes_out),
                "mastered_count": sum(1 for n in nodes_out if n["status"] == "mastered"),
            },
        }


__all__ = ["SkillNode", "SkillGraphEdge", "SkillGraphService"]
