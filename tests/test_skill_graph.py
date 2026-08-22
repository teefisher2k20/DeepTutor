"""Unit tests for Skill Graph Service."""

from deeptutor.services.space.skill_graph import SkillGraphService, SkillNode


def test_parse_skill_md():
    service = SkillGraphService()
    content = """# Calculus & Analysis
description: Mastery of derivatives, integrals, and series.
prerequisites: ['algebra', 'trigonometry']
"""
    node = service.parse_skill_md(content, "calculus")
    assert node.name == "Calculus & Analysis"
    assert node.description == "Mastery of derivatives, integrals, and series."
    assert "algebra" in node.prerequisites
    assert "trigonometry" in node.prerequisites


def test_build_graph():
    service = SkillGraphService()
    nodes = [
        SkillNode("algebra", "Algebra", "Basic Algebra", 90.0),
        SkillNode("calculus", "Calculus", "Calculus I", 40.0, prerequisites=["algebra"]),
    ]
    graph = service.build_graph(nodes, memory_states={"calculus": 88.0})

    assert graph["summary"]["total_skills"] == 2
    assert graph["summary"]["mastered_count"] == 2
    assert len(graph["edges"]) == 1
    assert graph["edges"][0]["source"] == "algebra"
    assert graph["edges"][0]["target"] == "calculus"
