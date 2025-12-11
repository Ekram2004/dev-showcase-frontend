// src/graphql/mutations/skills.ts
import { gql } from "@apollo/client";

export const ADD_SKILL_TO_PROFILE = gql`
  mutation AddSkillToProfile($skillId: ID!, $proficiencyLevel: ProficiencyLevel!) {
    addSkillToProfile(skillId: $skillId
      proficiencyLevel: $proficiencyLevel) {
      proficiencyLevel
      skill {
        id
        name
      }
      user {
        id
      }
    }
  }
`;

export const UPDATE_SKILL = gql`
  mutation UpdateSkillProficiency(
    $skillId: ID!
    $proficiencyLevel: ProficiencyLevel!
  ) {
    updateSkillProficiency(
      skillId: $skillId
      proficiencyLevel: $proficiencyLevel
    ){
    proficiencyLevel
    skill {
      id
      name
    }
    user {
      id
    }
  }
}
`;



export const DELETE_SKILL = gql`
  mutation removeSkillFromProfile($skillId: ID!) {
    removeSkillFromProfile(skillId: $skillId)
}
`;
