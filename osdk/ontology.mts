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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-2422 under ADR-2608130100 and ADR-0093.",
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

export const objPolicyDocument = defineObject({
  apiName: "PolicyDocument",
  displayName: "Policy Document",
  pluralDisplayName: "Policy Documents",
  description: "A policy document managed within the practice, covering drafting, review, and disclosure lifecycle.",
  primaryKeyPropertyApiName: "documentId",
  titlePropertyApiName: "documentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    documentId: str(),
    title: str(),
    version: str(),
    status: str(),
    confidentialityLevel: str(),
    lastModifiedAt: ts(),
    wordCount: int(),
    retrievalId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFilingRecord = defineObject({
  apiName: "FilingRecord",
  displayName: "Filing Record",
  pluralDisplayName: "Filing Records",
  description: "A record of a physical filing operation performed by the document-handling robot.",
  primaryKeyPropertyApiName: "filingId",
  titlePropertyApiName: "filingId",
  implementsInterfaces: interfaceMapping,
  properties: {
    filingId: str(),
    archiveLocation: str(),
    robotId: str(),
    scanQualityScore: dbl(),
    filingTimestamp: ts(),
    verified: bool(),
    documentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance gate that evaluates and approves or rejects proposed actions before execution.",
  primaryKeyPropertyApiName: "gateId",
  titlePropertyApiName: "gateId",
  implementsInterfaces: interfaceMapping,
  properties: {
    gateId: str(),
    decision: str(),
    riskLevel: str(),
    rationale: str(),
    evaluatedAt: ts(),
    requiresHumanReview: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPracticeActor = defineObject({
  apiName: "PracticeActor",
  displayName: "Practice Actor",
  pluralDisplayName: "Practice Actors",
  description: "An actor entity that proposes actions within the policy administration practice workflow.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    displayName: str(),
    role: str(),
    activeProposals: int(),
    lastActiveAt: ts(),
    isAuthorized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveRetrieval = defineObject({
  apiName: "ArchiveRetrieval",
  displayName: "Archive Retrieval",
  pluralDisplayName: "Archive Retrievals",
  description: "A record of a robot-performed archive retrieval operation for locating and extracting stored documents.",
  primaryKeyPropertyApiName: "retrievalId",
  titlePropertyApiName: "retrievalId",
  implementsInterfaces: interfaceMapping,
  properties: {
    retrievalId: str(),
    targetArchive: str(),
    retrievedDocumentIds: str(),
    retrievalDurationMs: int(),
    robotId: str(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDisclosureRecord = defineObject({
  apiName: "DisclosureRecord",
  displayName: "Disclosure Record",
  pluralDisplayName: "Disclosure Records",
  description: "An immutable audit entry recording a disclosure event tied to a policy document.",
  primaryKeyPropertyApiName: "disclosureId",
  titlePropertyApiName: "disclosureId",
  implementsInterfaces: interfaceMapping,
  properties: {
    disclosureId: str(),
    disclosedBy: str(),
    disclosureType: str(),
    occurredAt: ts(),
    immutable: bool(),
    documentId: str(),
    gateId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkDocumentFiling = defineLink({
  apiName: "documentFiling",
  one: {
    object: objPolicyDocument,
    metadata: {
      apiName: "filingRecords",
      displayName: "filingRecords",
      pluralDisplayName: "filingRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFilingRecord,
    metadata: {
      apiName: "document",
      displayName: "document",
      pluralDisplayName: "document",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkActorProposal = defineLink({
  apiName: "actorProposal",
  one: {
    object: objPracticeActor,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "proposingActor",
      displayName: "proposingActor",
      pluralDisplayName: "proposingActor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkDocumentDisclosure = defineLink({
  apiName: "documentDisclosure",
  one: {
    object: objPolicyDocument,
    metadata: {
      apiName: "disclosureRecords",
      displayName: "disclosureRecords",
      pluralDisplayName: "disclosureRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "document",
      displayName: "document",
      pluralDisplayName: "document",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "documentId",
});

export const linkRetrievalDocument = defineLink({
  apiName: "retrievalDocument",
  one: {
    object: objArchiveRetrieval,
    metadata: {
      apiName: "retrievedDocuments",
      displayName: "retrievedDocuments",
      pluralDisplayName: "retrievedDocuments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPolicyDocument,
    metadata: {
      apiName: "retrieval",
      displayName: "retrieval",
      pluralDisplayName: "retrieval",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "retrievalId",
});

export const linkGateDisclosure = defineLink({
  apiName: "gateDisclosure",
  one: {
    object: objGovernorGate,
    metadata: {
      apiName: "gatedDisclosures",
      displayName: "gatedDisclosures",
      pluralDisplayName: "gatedDisclosures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDisclosureRecord,
    metadata: {
      apiName: "gate",
      displayName: "gate",
      pluralDisplayName: "gate",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "gateId",
});

export const actionFilePolicyDocument = defineCreateObjectAction({
  objectType: objFilingRecord,
  apiName: "file-policy-document",
  displayName: "File Policy Document",
  description: "Creates a new filing record for a policy document, dispatched to the document-handling robot for physical archive placement.",
  status: "active",
  parameterConfiguration: {
    filingId: reqStr(),
    archiveLocation: reqStr(),
    robotId: reqStr(),
    scanQualityScore: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeGovernorReview = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "propose-governor-review",
  displayName: "Propose Governor Review",
  description: "Submits a proposed action to the Policy Administration Governor for risk evaluation and approval gating.",
  status: "active",
  parameterConfiguration: {
    gateId: reqStr(),
    decision: reqStr(),
    riskLevel: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRetrieveArchiveDocument = defineCreateObjectAction({
  objectType: objArchiveRetrieval,
  apiName: "retrieve-archive-document",
  displayName: "Retrieve Archive Document",
  description: "Initiates a robot-performed archive retrieval to locate and extract a stored policy document.",
  status: "active",
  parameterConfiguration: {
    retrievalId: reqStr(),
    targetArchive: reqStr(),
    retrievedDocumentIds: reqStr(),
    retrievalDurationMs: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordDisclosureEvent = defineCreateObjectAction({
  objectType: objDisclosureRecord,
  apiName: "record-disclosure-event",
  displayName: "Record Disclosure Event",
  description: "Appends an immutable audit entry to the disclosure ledger for a policy document.",
  status: "active",
  parameterConfiguration: {
    disclosureId: reqStr(),
    disclosedBy: reqStr(),
    disclosureType: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizePracticeActor = defineCreateObjectAction({
  objectType: objPracticeActor,
  apiName: "authorize-practice-actor",
  displayName: "Authorize Practice Actor",
  description: "Grants or revokes authorization credentials for a practice actor to propose actions.",
  status: "active",
  parameterConfiguration: {
    actorId: reqStr(),
    displayName: reqStr(),
    role: reqStr(),
    activeProposals: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
