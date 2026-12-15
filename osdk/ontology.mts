import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-png under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objProcurementThreshold = defineObject({
  apiName: "ProcurementThreshold",
  displayName: "Procurement Value Threshold",
  pluralDisplayName: "Procurement Value Thresholds",
  description: "A tiered procurement-value threshold defined under Section 26(1) of the National Procurement Act 2018 (as amended 2021).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    thresholdAmountKina: dbl(),
    thresholdTier: int(),
    regulatoryInstrument: str(),
    isActive: bool(),
    lastAmendedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBusinessRegistration = defineObject({
  apiName: "BusinessRegistration",
  displayName: "Business / Company Registration",
  pluralDisplayName: "Business / Company Registrations",
  description: "A business or company registration record filed with the Investment Promotion Authority (IPA) under the Companies Act 1997.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    registrationNumber: str(),
    legalEntityName: str(),
    registrationDate: ts(),
    entityType: str(),
    foreignEnterpriseCertificate: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objTaxIdentification = defineObject({
  apiName: "TaxIdentification",
  displayName: "Tax Identification Record",
  pluralDisplayName: "Tax Identification Records",
  description: "A Tax Identification Number (TIN) registration record issued by the Internal Revenue Commission (IRC), either TIN1 (non-individual) or TIN2 (individual).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    tinNumber: str(),
    tinClassification: str(),
    issuanceDate: ts(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMarketEntryPhase = defineObject({
  apiName: "MarketEntryPhase",
  displayName: "Market-Entry Phase",
  pluralDisplayName: "Market-Entry Phases",
  description: "A discrete phase in the market-entry compliance workflow, modeled after the phase state machine in src/marketentry/phase.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    isCompleted: bool(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStatutoryBody = defineObject({
  apiName: "StatutoryBody",
  displayName: "Statutory Body",
  pluralDisplayName: "Statutory Bodys",
  description: "A Papua New Guinea statutory body or authority, such as the National Procurement Commission or the Investment Promotion Authority.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    bodyName: str(),
    enablingAct: str(),
    jurisdictionCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceOperation = defineObject({
  apiName: "ComplianceOperation",
  displayName: "Compliance Operation",
  pluralDisplayName: "Compliance Operations",
  description: "A governed compliance operation or transaction within the market-entry workflow, modeled after src/marketentry/operation.cljk.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operationType: str(),
    initiatedAt: ts(),
    outcome: str(),
    auditLedgerRef: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkProcurementThresholdGoverns = defineLink({
  apiName: "procurementThresholdGoverns",
  one: {
    object: objStatutoryBody,
    metadata: {
      apiName: "governingBody",
      displayName: "governingBody",
      pluralDisplayName: "governingBody",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProcurementThreshold,
    metadata: {
      apiName: "thresholdTiers",
      displayName: "thresholdTiers",
      pluralDisplayName: "thresholdTiers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBusinessRegistrationRequiresTin = defineLink({
  apiName: "businessRegistrationRequiresTin",
  one: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "registeredEntity",
      displayName: "registeredEntity",
      pluralDisplayName: "registeredEntity",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objTaxIdentification,
    metadata: {
      apiName: "associatedTinRecords",
      displayName: "associatedTinRecords",
      pluralDisplayName: "associatedTinRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkMarketEntryPhaseContainsOperation = defineLink({
  apiName: "marketEntryPhaseContainsOperation",
  one: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "parentPhase",
      displayName: "parentPhase",
      pluralDisplayName: "parentPhase",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceOperation,
    metadata: {
      apiName: "phaseOperations",
      displayName: "phaseOperations",
      pluralDisplayName: "phaseOperations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStatutoryBodyOverseesPhase = defineLink({
  apiName: "statutoryBodyOverseesPhase",
  one: {
    object: objStatutoryBody,
    metadata: {
      apiName: "overseeingBody",
      displayName: "overseeingBody",
      pluralDisplayName: "overseeingBody",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMarketEntryPhase,
    metadata: {
      apiName: "managedPhases",
      displayName: "managedPhases",
      pluralDisplayName: "managedPhases",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceOperationVerifiesRegistration = defineLink({
  apiName: "complianceOperationVerifiesRegistration",
  one: {
    object: objComplianceOperation,
    metadata: {
      apiName: "verifyingOperation",
      displayName: "verifyingOperation",
      pluralDisplayName: "verifyingOperation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBusinessRegistration,
    metadata: {
      apiName: "verifiedRegistrations",
      displayName: "verifiedRegistrations",
      pluralDisplayName: "verifiedRegistrations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterProcurementThresholdTier = defineCreateObjectAction({
  objectType: objProcurementThreshold,
  apiName: "register-procurement-threshold-tier",
  displayName: "Register Procurement Threshold Tier",
  description: "Create or update a procurement-value threshold tier under Section 26(1) of the National Procurement Act 2018.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    thresholdAmountKina: reqDbl(),
    thresholdTier: reqInt(),
    regulatoryInstrument: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFileBusinessRegistration = defineCreateObjectAction({
  objectType: objBusinessRegistration,
  apiName: "file-business-registration",
  displayName: "File Business Registration",
  description: "Record a new business or company registration with the Investment Promotion Authority under the Companies Act 1997.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    registrationNumber: reqStr(),
    legalEntityName: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueTaxIdentification = defineCreateObjectAction({
  objectType: objTaxIdentification,
  apiName: "issue-tax-identification",
  displayName: "Issue Tax Identification",
  description: "Issue a TIN1 or TIN2 tax identification number via the Internal Revenue Commission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    tinNumber: reqStr(),
    tinClassification: reqStr(),
    issuanceDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceMarketEntryPhase = defineCreateObjectAction({
  objectType: objMarketEntryPhase,
  apiName: "advance-market-entry-phase",
  displayName: "Advance Market-Entry Phase",
  description: "Mark a market-entry compliance phase as completed and advance to the next phase.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    isCompleted: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionExecuteComplianceOperation = defineCreateObjectAction({
  objectType: objComplianceOperation,
  apiName: "execute-compliance-operation",
  displayName: "Execute Compliance Operation",
  description: "Initiate and record a governed compliance operation within the market-entry workflow, writing to the audit ledger.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operationType: reqStr(),
    initiatedAt: reqTs(),
    outcome: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
