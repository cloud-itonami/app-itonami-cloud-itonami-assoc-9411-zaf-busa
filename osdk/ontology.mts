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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-zaf-busa under ADR-2608130100 and ADR-0093.",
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

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Self-Regulatory Rule",
  pluralDisplayName: "Industry Self-Regulatory Rules",
  description: "A self-regulatory rule or code of conduct published by BUSA for business, employers, and professional membership organizations under ISIC 9411.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforced: bool(),
    linkId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMembershipRecord = defineObject({
  apiName: "MembershipRecord",
  displayName: "BUSA Membership Record",
  pluralDisplayName: "BUSA Membership Records",
  description: "A record of an organization's membership status within Business Unity South Africa.",
  primaryKeyPropertyApiName: "membershipId",
  titlePropertyApiName: "membershipId",
  implementsInterfaces: interfaceMapping,
  properties: {
    membershipId: str(),
    memberOrganizationName: str(),
    membershipTier: str(),
    joinedDate: ts(),
    annualDuesZar: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific compliance obligation derived from an industry rule that member organizations must fulfill.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadlineDays: int(),
    penaltyAmountZar: dbl(),
    isMandatory: bool(),
    lastReviewDate: ts(),
    ruleId: str(),
    membershipId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable audit trail entry recording compliance verification or rule enforcement actions.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    actionType: str(),
    actorId: str(),
    occurredAt: ts(),
    resultStatus: str(),
    evidenceHash: str(),
    obligationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFederationLink = defineObject({
  apiName: "FederationLink",
  displayName: "Federation Link",
  pluralDisplayName: "Federation Links",
  description: "A cross-repository link connecting this BUSA catalog to a peer ISIC 9411 association catalog in the cloud-itonami compliance-fact federation.",
  primaryKeyPropertyApiName: "linkId",
  titlePropertyApiName: "linkId",
  implementsInterfaces: interfaceMapping,
  properties: {
    linkId: str(),
    peerRepoSlug: str(),
    peerIso3166: str(),
    linkEstablishedAt: ts(),
    isReciprocal: bool(),
    syncFrequencyHours: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleObligation = defineLink({
  apiName: "ruleObligation",
  one: {
    object: objIndustryRule,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkMembershipObligation = defineLink({
  apiName: "membershipObligation",
  one: {
    object: objMembershipRecord,
    metadata: {
      apiName: "obligations",
      displayName: "obligations",
      pluralDisplayName: "obligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "memberRecord",
      displayName: "memberRecord",
      pluralDisplayName: "memberRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "membershipId",
});

export const linkObligationAuditEntry = defineLink({
  apiName: "obligationAuditEntry",
  one: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditEntries",
      displayName: "auditEntries",
      pluralDisplayName: "auditEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "relatedObligation",
      displayName: "relatedObligation",
      pluralDisplayName: "relatedObligation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "obligationId",
});

export const linkFederationPeerLink = defineLink({
  apiName: "federationPeerLink",
  one: {
    object: objFederationLink,
    metadata: {
      apiName: "linkedRules",
      displayName: "linkedRules",
      pluralDisplayName: "linkedRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "federationLink",
      displayName: "federationLink",
      pluralDisplayName: "federationLink",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "linkId",
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Register a new self-regulatory rule in the BUSA catalog with initial metadata and effective date.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    effectiveDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEnrollMemberOrganization = defineCreateObjectAction({
  objectType: objMembershipRecord,
  apiName: "enroll-member-organization",
  displayName: "Enroll Member Organization",
  description: "Create a new membership record for an organization joining Business Unity South Africa.",
  status: "active",
  parameterConfiguration: {
    membershipId: reqStr(),
    memberOrganizationName: reqStr(),
    membershipTier: reqStr(),
    joinedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeriveComplianceObligation = defineCreateObjectAction({
  objectType: objComplianceObligation,
  apiName: "derive-compliance-obligation",
  displayName: "Derive Compliance Obligation",
  description: "Generate a compliance obligation from an existing industry rule and assign it to a member organization.",
  status: "active",
  parameterConfiguration: {
    obligationId: reqStr(),
    obligationDescription: reqStr(),
    deadlineDays: reqInt(),
    penaltyAmountZar: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditVerification = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-verification",
  displayName: "Record Audit Verification",
  description: "Append an immutable audit ledger entry recording a compliance verification outcome.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    actionType: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionEstablishFederationLink = defineCreateObjectAction({
  objectType: objFederationLink,
  apiName: "establish-federation-link",
  displayName: "Establish Federation Link",
  description: "Create a cross-repository federation link to a peer ISIC 9411 association catalog.",
  status: "active",
  parameterConfiguration: {
    linkId: reqStr(),
    peerRepoSlug: reqStr(),
    peerIso3166: reqStr(),
    linkEstablishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
