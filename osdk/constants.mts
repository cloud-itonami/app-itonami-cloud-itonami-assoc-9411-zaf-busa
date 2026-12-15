export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-zaf-busa" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.zafbusaindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411ZafBu" as const;
export const ONTOLOGY_DISPLAY_NAME = "BUSA Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking Business Unity South Africa (ISIC 9411) industry self-regulatory rules, membership records, and compliance obligations across the cloud-itonami compliance-fact federation." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/zaf-busa-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "ruleId",
  "MembershipRecord": "membershipId",
  "ComplianceObligation": "obligationId",
  "AuditLedgerEntry": "entryId",
  "FederationLink": "linkId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "ruleId"
  },
  "enroll-member-organization": {
    "objectType": "MembershipRecord",
    "primaryKey": "membershipId"
  },
  "derive-compliance-obligation": {
    "objectType": "ComplianceObligation",
    "primaryKey": "obligationId"
  },
  "record-audit-verification": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "establish-federation-link": {
    "objectType": "FederationLink",
    "primaryKey": "linkId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
