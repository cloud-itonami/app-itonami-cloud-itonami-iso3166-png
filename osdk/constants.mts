export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-png" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.pngmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Png" as const;
export const ONTOLOGY_DISPLAY_NAME = "Papua New Guinea Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for public-sector market-entry compliance in Papua New Guinea, covering NPC procurement thresholds, IPA business registration, and IRC tax identification." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/png-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProcurementThreshold": "entityId",
  "BusinessRegistration": "entityId",
  "TaxIdentification": "entityId",
  "MarketEntryPhase": "entityId",
  "StatutoryBody": "entityId",
  "ComplianceOperation": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-procurement-threshold-tier": {
    "objectType": "ProcurementThreshold",
    "primaryKey": "entityId"
  },
  "file-business-registration": {
    "objectType": "BusinessRegistration",
    "primaryKey": "entityId"
  },
  "issue-tax-identification": {
    "objectType": "TaxIdentification",
    "primaryKey": "entityId"
  },
  "advance-market-entry-phase": {
    "objectType": "MarketEntryPhase",
    "primaryKey": "entityId"
  },
  "execute-compliance-operation": {
    "objectType": "ComplianceOperation",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
