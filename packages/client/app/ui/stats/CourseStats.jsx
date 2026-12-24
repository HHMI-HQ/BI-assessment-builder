import React from "react";
import styled from "styled-components";
import { th, grid } from "@coko/client";
import { Table } from "../common";
import { useMetadata } from "../../utilities";

const StyledTable = styled(Table)`
  .ant-table-row-level-1 {
    background-color: ${th("colorBackgroundHue")};
  }
  .ant-table-row[data-row-key^="label-"] {
    &:not([data-row-key~="category-meta"]) td {
      background-color: ${th("colorBackgroundHue")};
      color: ${th("colorSecondary")};
      font-size: ${th("fontSizeBaseSmall")};
      padding-block: ${grid(1)};
      &:hover {
        background-color: ${th("colorBackgroundHue")};
      }
    }
    &[data-row-key~="category-meta"] td {
      background-color: ${th("colorBackgroundHue")};
      color: ${th("colorSecondary")};
      &:hover {
        background-color: ${th("colorBackgroundHue")};
      }
    }
  }
`;

const { Column } = Table;

const CourseStats = ({
  statusFilter,
  loading,
  onExpandCourseRow,
  coursesCounts = [],
  unitsCounts = [],
  courseTopicCounts = [],
  learningObjectivesCounts = [],
  essentialKnowledgeCounts = [],
  ibObjectivesCounts = [],
  aamcConceptCounts = [],
  aamcCategoryCounts = [],
  coreConceptCounts = [],
  subdisciplineCounts = [],
  subdisciplineStatementCounts = [],
  coreCompetenceCounts = [],
  subcompetenceCounts = [],
  subcompetenceStatementCounts = [],
}) => {
  const { metadata } = useMetadata();
  console.log(metadata);
  console.log("coreCompetenceCounts");
  console.log(coreCompetenceCounts);
  console.log("subcompetenceCounts");
  console.log(subcompetenceCounts);
  console.log("subcompetenceStatementCounts");
  console.log(subcompetenceStatementCounts);

  const renderCourseSubitemsL1 = (course) => {
    let units;
    switch (course.textValue) {
      case "apBiology":
      case "apEnvironmentalScience":
        units = course.units.map((unit) => ({
          key: unit.value,
          curriculaLabel: unit.label,
          type: "unit",
          itemsPerCurricula:
            unitsCounts.find((s) => s.value === unit.value)?.count || 0,
          children: renderUnitSubitems(course, unit.value),
        }));

        const sciencePractices = course.sciencePractices?.map((sp) => ({
          key: sp.value,
          curriculaLabel: sp.label,
          itemsPerCurricula:
            unitsCounts.find((s) => s.value === sp.value)?.count || 0,
        }));

        if (sciencePractices.length) {
          units.unshift({
            key: `label-units-${course.value}`,
            curriculaLabel: "Unit",
          });
          sciencePractices.unshift({
            key: `label-sp-${course.value}`,
            curriculaLabel: "Science Practice",
          });
        }

        return [...units, ...sciencePractices];

      case "biBiology":
      case "biEnvironmentalScience":
        units = course.units.map((unit) => ({
          key: unit.value,
          curriculaLabel: unit.label,
          itemsPerCurricula:
            unitsCounts.find((s) => s.value === unit.value)?.count || 0,
          type: "unit",
          children: renderUnitSubitems(course, unit.value),
        }));

        return units;

      case "introBioForMajors":
        units = course.units.map((unit) => ({
          key: unit.value,
          curriculaLabel: unit.label,
          itemsPerCurricula:
            unitsCounts.find((s) => s.value === unit.value)?.count || 0,
          type: "unit",
          children: renderUnitSubitems(course, unit.value),
        }));

        const aamc = introToBioMetaCategory("aamcFuturePhysicians");
        const vc = introToBioMetaCategory("visionAndChange");

        return [...units, ...vc, ...aamc];

      case "ngss":
        const practices = course.practices.map((p) => ({
          key: p.value,
          curriculaLabel: p.label,
          itemsPerCurricula:
            unitsCounts.find((practice) => practice.value === p.value)?.count ||
            "0",
        }));
        const crosscuttingConcepts = course.crosscuttingConcepts.map((ccc) => ({
          key: ccc.value,
          curriculaLabel: ccc.label,
          itemsPerCurricula:
            unitsCounts.find((concept) => concept.value === ccc.value)?.count ||
            "0",
        }));
        const disciplinaryCoreIdeas = course.disciplinaryCoreIdeas.map(
          (dci) => ({
            key: dci.value,
            curriculaLabel: dci.label,
            itemsPerCurricula:
              unitsCounts.find((d) => d.value === dci.value)?.count || "0",
          }),
        );
        return [
          { key: "label-practices", curriculaLabel: "By Practice" },
          ...practices,
          { key: "label-ccc", curriculaLabel: "Crosscutting Concepts" },
          ...crosscuttingConcepts,
          { key: "label-dci", curriculaLabel: "Disciplinary Core Ideas" },
          ...disciplinaryCoreIdeas,
        ];

      default:
        break;
    }
  };

  const introToBioMetaCategory = (which) => {
    const metaframework = metadata.introToBioMeta.find(
      (m) => m.textValue === which,
    );

    switch (which) {
      case "aamcFuturePhysicians":
        return [
          {
            key: "label-aamc category-meta",
            curriculaLabel: "AAMC Future Physicians",
            type: "aamc",
            children: metaframework.concepts.map((c) => ({
              key: c.value,
              curriculaLabel: c.label,
              itemsPerCurricula:
                aamcConceptCounts.find((conc) => conc.value === c.value)
                  ?.count || 0,
              type: "aamc-concept",
              children: metaframework.categories
                .filter((cat) => cat.concept === c.value)
                .map((cat) => ({
                  key: cat.value,
                  curriculaLabel: cat.label,
                  itemsPerCurricula:
                    aamcCategoryCounts.find(
                      (categ) => categ.value === cat.value,
                    )?.count || 0,
                })),
            })),
          },
        ];

      case "visionAndChange":
        return [
          {
            key: "label-vc category-meta",
            curriculaLabel: "Vision and Change",
            children: [
              {
                key: "label-concepts category-meta",
                curriculaLabel: "Core Concepts",
                // itemsPerCurricula: 0,
                type: "coreConceptsRoot",
                children: metaframework.coreConcepts.map((cc) => ({
                  key: cc.value,
                  curriculaLabel: cc.label,
                  type: "coreConcept",
                  itemsPerCurricula:
                    coreConceptCounts.find(
                      (coreConcept) => coreConcept.value === cc.value,
                    )?.count || 0,
                  children: metaframework.subdisciplines
                    .filter((sd) => sd.coreConcept === cc.value)
                    .map((sd) => ({
                      key: sd.value,
                      curriculaLabel: sd.label,
                      itemsPerCurricula:
                        subdisciplineCounts.find(
                          (subdis) => subdis.value === sd.value,
                        )?.count || 0,
                      type: "subdiscipline",
                      children: metaframework.subdisciplineStatements
                        .filter((sds) => sds.subdiscipline === sd.value)
                        .map((sds) => ({
                          key: sds.value,
                          curriculaLabel: sds.label,
                          itemsPerCurricula:
                            subdisciplineStatementCounts.find(
                              (statements) => statements.value === sds.value,
                            )?.count || 0,
                        })),
                    })),
                })),
              },
              {
                key: "label-competencies category-meta",
                curriculaLabel: "Core Competencies",
                type: "coreCompetencesRoot",
                children: metaframework.coreCompetencies.map((c) => ({
                  key: c.value,
                  curriculaLabel: c.label,
                  itemsPerCurricula:
                    coreCompetenceCounts.find((cc) => cc.value === c.value)
                      ?.count || 0,
                  type: "coreCompetence",
                  children: metaframework.subcompetencies
                    .filter((sc) => sc.coreCompetence === c.value)
                    .map((sc) => ({
                      key: sc.value,
                      curriculaLabel: sc.label,
                      itemsPerCurricula:
                        subcompetenceCounts.find(
                          (subc) => subc.value === sc.value,
                        )?.count || 0,
                      type: "subcompetence",
                      children: metaframework.subcompetenceStatements
                        .filter((scs) => scs.subcompetence === sc.value)
                        .map((scs) => ({
                          key: scs.value,
                          curriculaLabel: scs.label,
                          itemsPerCurricula:
                            subcompetenceStatementCounts.find(
                              (subcs) => subcs.value === scs.value,
                            )?.count || 0,
                        })),
                    })),
                })),
              },
            ],
          },
        ];
      default:
        break;
    }
  };

  const renderUnitSubitems = (course, unitId) => {
    const topics = course.topics
      .filter((t) => t.unit === unitId)
      .map((t) => ({
        key: t.value,
        curriculaLabel: t.label,
        itemsPerCurricula:
          courseTopicCounts.find((c) => c.value === t.value)?.count || 0,
        type: "courseTopic",
        courseRef: course.textValue,
        children: renderTopicSubitems(course, t.value),
      }));

    return topics;
  };

  const renderTopicSubitems = (course, topicId) => {
    switch (course.textValue) {
      case "apBiology":
      case "apEnvironmentalScience":
      case "introBioForMajors":
        return course.learningObjectives
          .filter((lo) => lo.topic === topicId)
          .map((lo) => ({
            key: lo.value,
            curriculaLabel: lo.label,
            itemsPerCurricula:
              learningObjectivesCounts.find((l) => l.value === lo.value)
                ?.count || 0,
            type: "learningObjective",
            ...(course.textValue !== "introBioForMajors" && {
              children: renderEssentialKnowledge(course, lo.value),
            }),
          }));
      case "biBiology":
      case "biEnvironmentalScience":
        const applications = course.applications
          .filter((a) => a.topic === topicId)
          .map((a) => ({
            key: a.value,
            curriculaLabel: a.label,
            itemsPerCurricula:
              ibObjectivesCounts.find((app) => app.value === a.value)?.count ||
              0,
          }));
        const skills = course.skills
          .filter((s) => s.topic === topicId)
          .map((s) => ({
            key: s.value,
            curriculaLabel: s.label,
            itemsPerCurricula:
              ibObjectivesCounts.find((skill) => skill.value === s.value)
                ?.count || 0,
          }));
        const understandings = course.understandings
          .filter((u) => u.topic === topicId)
          .map((u) => ({
            key: u.value,
            curriculaLabel: u.label,
            itemsPerCurricula:
              ibObjectivesCounts.find((und) => und.value === u.value)?.count ||
              0,
          }));
        let returnArray = [];
        applications.length &&
          returnArray.push(
            ...[
              {
                key: `label-applications-${topicId}`,
                curriculaLabel: "Course Subtopic",
              },
              ...applications,
            ],
          );
        skills.length &&
          returnArray.push(
            ...[
              {
                key: `label-skills-${topicId}`,
                curriculaLabel: "Content Statement",
              },
              ...skills,
            ],
          );
        understandings.length &&
          returnArray.push(
            ...[
              {
                key: `label-understanding-${topicId}`,
                curriculaLabel: "Understanding",
              },
              ...understandings,
            ],
          );
        return returnArray;
      default:
        break;
    }
  };

  const renderEssentialKnowledge = (course, loId) => {
    return course.essentialKnowledge
      .filter((ek) => ek.learningObjective === loId)
      .map((ek) => ({
        key: ek.value,
        curriculaLabel: ek.label,
        itemsPerCurricula:
          essentialKnowledgeCounts.find((e) => e.value === ek.value)?.count ||
          0,
      }));
  };

  const dataSource = metadata.frameworks.map((course) => ({
    key: course.value,
    curriculaLabel: course.label,
    type: "course",
    itemsPerCurricula:
      coursesCounts && coursesCounts.find((c) => c.value === course.value)
        ? coursesCounts.find((c) => c.value === course.value).count
        : "0",
    children: renderCourseSubitemsL1(course),
  }));

  return (
    <StyledTable
      dataSource={dataSource}
      expandable={{
        onExpand: (expanded, rec) => expanded && onExpandCourseRow(rec),
      }}
      key={statusFilter}
      loading={loading}
    >
      <Column
        dataIndex="curriculaLabel"
        key="curriculaLabel"
        title="Course"
        onCell={(rec) => ({
          colSpan: rec.key.startsWith("label") ? 2 : 1,
        })}
      />
      <Column
        dataIndex="itemsPerCurricula"
        key="itemsPerCurricula"
        title="Number of items"
        onCell={(rec) => ({
          colSpan: rec.key.startsWith("label") ? 0 : 1,
        })}
      />
    </StyledTable>
  );
};

export default CourseStats;
