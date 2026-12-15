import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordDisclosureEvent {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    disclosedBy: {
      displayName: 'DisclosedBy';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclosureId: {
      displayName: 'DisclosureId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    disclosureType: {
      displayName: 'DisclosureType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    documentId: {
      displayName: 'DocumentId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gateId: {
      displayName: 'GateId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    immutable: {
      displayName: 'Immutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Appends an immutable audit entry to the disclosure ledger for a policy document.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly disclosedBy: ActionParam.PrimitiveType<'string'>;

    readonly disclosureId: ActionParam.PrimitiveType<'string'>;

    readonly disclosureType: ActionParam.PrimitiveType<'string'>;

    readonly documentId?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly gateId?: ActionParam.PrimitiveType<'string'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly immutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit entry to the disclosure ledger for a policy document.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordDisclosureEvent.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordDisclosureEvent.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit entry to the disclosure ledger for a policy document.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} disclosedBy
 * @param {ActionParam.PrimitiveType<"string">} disclosureId
 * @param {ActionParam.PrimitiveType<"string">} disclosureType
 * @param {ActionParam.PrimitiveType<"string">} [documentId]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} [gateId]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [immutable]
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordDisclosureEvent extends ActionDefinition<recordDisclosureEvent.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordDisclosureEvent';
    description: 'Appends an immutable audit entry to the disclosure ledger for a policy document.';
    displayName: 'Record Disclosure Event';
    modifiedEntities: {
      DisclosureRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordDisclosureEvent.ParamsDefinition;
    rid: 'ri.action.record-disclosure-event';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-disclosure-event';

    signatures: recordDisclosureEvent.Signatures;
  };
  apiName: 'recordDisclosureEvent';
  type: 'action';
  unsanitizedApiName: 'record-disclosure-event';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordDisclosureEvent: recordDisclosureEvent = {
  apiName: 'recordDisclosureEvent',
  type: 'action',
  unsanitizedApiName: 'record-disclosure-event',
  osdkMetadata: $osdkMetadata,
};
