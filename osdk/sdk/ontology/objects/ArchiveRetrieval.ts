import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PolicyDocument } from './PolicyDocument.js';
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

export namespace ArchiveRetrieval {
  export type PropertyKeys =
    | 'completedAt'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'retrievalDurationMs'
    | 'retrievalId'
    | 'retrievedDocumentIds'
    | 'robotId'
    | 'targetArchive'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly retrievedDocuments: PolicyDocument.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CompletedAt'
     */
    readonly completedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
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
     *   display name: 'RetrievalDurationMs'
     */
    readonly retrievalDurationMs: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RetrievalId'
     */
    readonly retrievalId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'RetrievedDocumentIds'
     */
    readonly retrievedDocumentIds: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RobotId'
     */
    readonly robotId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TargetArchive'
     */
    readonly targetArchive: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ArchiveRetrieval, ArchiveRetrieval.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArchiveRetrieval.Props = keyof ArchiveRetrieval.Props,
  > = $Osdk.Instance<ArchiveRetrieval, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ArchiveRetrieval.Props = keyof ArchiveRetrieval.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ArchiveRetrieval extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ArchiveRetrieval';
  primaryKeyApiName: 'retrievalId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ArchiveRetrieval.ObjectSet;
    props: ArchiveRetrieval.Props;
    linksType: ArchiveRetrieval.Links;
    strictProps: ArchiveRetrieval.StrictProps;
    requiredProps: 'retrievalId';
    apiName: 'ArchiveRetrieval';
    description: 'A record of a robot-performed archive retrieval operation for locating and extracting stored documents.';
    displayName: 'Archive Retrieval';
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
      retrievedDocuments: $ObjectMetadata.Link<PolicyDocument, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'retrievalId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CompletedAt'
       */
      completedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'RetrievalDurationMs'
       */
      retrievalDurationMs: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievalId'
       */
      retrievalId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RetrievedDocumentIds'
       */
      retrievedDocumentIds: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RobotId'
       */
      robotId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TargetArchive'
       */
      targetArchive: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.ArchiveRetrieval';
    status: 'ACTIVE';
    titleProperty: 'retrievalId';
    type: 'object';
    visibility: undefined;
  };
}

export const ArchiveRetrieval = {
  type: 'object',
  apiName: 'ArchiveRetrieval',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'retrievalId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ArchiveRetrieval',
  },
} satisfies ArchiveRetrieval & { internalDoNotUseMetadata: { rid: string } } as ArchiveRetrieval;
