import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace retrieveArchiveDocument {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievalDurationMs: {
      displayName: 'RetrievalDurationMs';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    retrievalId: {
      displayName: 'RetrievalId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    retrievedDocumentIds: {
      displayName: 'RetrievedDocumentIds';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    targetArchive: {
      displayName: 'TargetArchive';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Initiates a robot-performed archive retrieval to locate and extract a stored policy document.
   */
  export interface Params {
    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly retrievalDurationMs: ActionParam.PrimitiveType<'integer'>;

    readonly retrievalId: ActionParam.PrimitiveType<'string'>;

    readonly retrievedDocumentIds: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly targetArchive: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiates a robot-performed archive retrieval to locate and extract a stored policy document.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: retrieveArchiveDocument.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<retrieveArchiveDocument.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiates a robot-performed archive retrieval to locate and extract a stored policy document.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} retrievalDurationMs
 * @param {ActionParam.PrimitiveType<"string">} retrievalId
 * @param {ActionParam.PrimitiveType<"string">} retrievedDocumentIds
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"string">} targetArchive
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface retrieveArchiveDocument extends ActionDefinition<retrieveArchiveDocument.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'retrieveArchiveDocument';
    description: 'Initiates a robot-performed archive retrieval to locate and extract a stored policy document.';
    displayName: 'Retrieve Archive Document';
    modifiedEntities: {
      ArchiveRetrieval: {
        created: true;
        modified: false;
      };
    };
    parameters: retrieveArchiveDocument.ParamsDefinition;
    rid: 'ri.action.retrieve-archive-document';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'retrieve-archive-document';

    signatures: retrieveArchiveDocument.Signatures;
  };
  apiName: 'retrieveArchiveDocument';
  type: 'action';
  unsanitizedApiName: 'retrieve-archive-document';
  osdkMetadata: typeof $osdkMetadata;
}

export const retrieveArchiveDocument: retrieveArchiveDocument = {
  apiName: 'retrieveArchiveDocument',
  type: 'action',
  unsanitizedApiName: 'retrieve-archive-document',
  osdkMetadata: $osdkMetadata,
};
