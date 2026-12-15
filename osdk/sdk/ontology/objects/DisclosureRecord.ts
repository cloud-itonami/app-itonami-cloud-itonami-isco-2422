import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { PolicyDocument } from './PolicyDocument.js';
import type { GovernorGate } from './GovernorGate.js';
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

export namespace DisclosureRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'disclosedBy'
    | 'disclosureId'
    | 'disclosureType'
    | 'documentId'
    | 'egressPermitted'
    | 'executionMode'
    | 'gateId'
    | 'governanceStatus'
    | 'immutable'
    | 'occurredAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly document: $SingleLinkAccessor<PolicyDocument>;
    readonly gate: $SingleLinkAccessor<GovernorGate>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosedBy'
     */
    readonly disclosedBy: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DisclosureId'
     */
    readonly disclosureId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'DisclosureType'
     */
    readonly disclosureType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DocumentId'
     */
    readonly documentId: $PropType['string'] | undefined;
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
     *   display name: 'GateId'
     */
    readonly gateId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Immutable'
     */
    readonly immutable: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<DisclosureRecord, DisclosureRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureRecord.Props = keyof DisclosureRecord.Props,
  > = $Osdk.Instance<DisclosureRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof DisclosureRecord.Props = keyof DisclosureRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface DisclosureRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'DisclosureRecord';
  primaryKeyApiName: 'disclosureId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: DisclosureRecord.ObjectSet;
    props: DisclosureRecord.Props;
    linksType: DisclosureRecord.Links;
    strictProps: DisclosureRecord.StrictProps;
    requiredProps: 'disclosureId';
    apiName: 'DisclosureRecord';
    description: 'An immutable audit entry recording a disclosure event tied to a policy document.';
    displayName: 'Disclosure Record';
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
      document: $ObjectMetadata.Link<PolicyDocument, false>;
      gate: $ObjectMetadata.Link<GovernorGate, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'disclosureId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosedBy'
       */
      disclosedBy: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureId'
       */
      disclosureId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DisclosureType'
       */
      disclosureType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DocumentId'
       */
      documentId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'GateId'
       */
      gateId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Immutable'
       */
      immutable: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.DisclosureRecord';
    status: 'ACTIVE';
    titleProperty: 'disclosureId';
    type: 'object';
    visibility: undefined;
  };
}

export const DisclosureRecord = {
  type: 'object',
  apiName: 'DisclosureRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'disclosureId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.DisclosureRecord',
  },
} satisfies DisclosureRecord & { internalDoNotUseMetadata: { rid: string } } as DisclosureRecord;
