// src/graphql/queries/skills.ts
import { gql } from "@apollo/client";

export const GET_MY_SKILLS = gql`
  query GetMySkills {
    mySkills {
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
