import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FilingRecord } from './FilingRecord.js';
import type { DisclosureRecord } from './DisclosureRecord.js';
import type { ArchiveRetrieval } from './ArchiveRetrieval.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace PolicyDocument {
  export type PropertyKeys =
    | 'confidentialityLevel'
    | 'createdAt'
    | 'documentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'lastModifiedAt'
    | 'retrievalId'
    | 'status'
    | 'title'
    | 'updatedAt'
    | 'validationDigest'
    | 'version'
    | 'wordCount';

  export interface Links {
    readonly disclosureRecords: DisclosureRecord.ObjectSet;
    readonly filingRecords: FilingRecord.ObjectSet;
    readonly retrieval: $SingleLinkAccessor<ArchiveRetrieval>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ConfidentialityLevel'
     */
    readonly confidentialityLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentId'
     */
    readonly documentId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastModifiedAt'
     */
    readonly lastModifiedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievalId'
     */
    readonly retrievalId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Title'
     */
    readonly title: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Version'
     */
    readonly version: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WordCount'
     */
    readonly wordCount: $PropType['integer'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<PolicyDocument, PolicyDocument.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PolicyDocument.Props = keyof PolicyDocument.Props,
  > = $Osdk.Instance<PolicyDocument, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof PolicyDocument.Props = keyof PolicyDocument.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface PolicyDocument extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'PolicyDocument';
  primaryKeyApiName: 'documentId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: PolicyDocument.ObjectSet;
    props: PolicyDocument.Props;
    linksType: PolicyDocument.Links;
    strictProps: PolicyDocument.StrictProps;
    requiredProps: 'documentId';
    apiName: 'PolicyDocument';
    description: 'A policy document managed within the practice, covering drafting, review, and disclosure lifecycle.';
    displayName: 'Policy Document';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      disclosureRecords: $ObjectMetadata.Link<DisclosureRecord, true>;
      filingRecords: $ObjectMetadata.Link<FilingRecord, true>;
      retrieval: $ObjectMetadata.Link<ArchiveRetrieval, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'documentId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ConfidentialityLevel'
       */
      confidentialityLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentId'
       */
      documentId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastModifiedAt'
       */
      lastModifiedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievalId'
       */
      retrievalId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Title'
       */
      title: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Version'
       */
      version: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WordCount'
       */
      wordCount: $PropertyDef<'integer', 'nullable', 'single'>;
    };
    rid: 'ri.PolicyDocument';
    status: 'ACTIVE';
    titleProperty: 'documentId';
    type: 'object';
    visibility: undefined;
  };
}

export const PolicyDocument = {
  type: 'object',
  apiName: 'PolicyDocument',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'documentId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.PolicyDocument',
  },
} satisfies PolicyDocument & { internalDoNotUseMetadata: { rid: string } } as PolicyDocument;
