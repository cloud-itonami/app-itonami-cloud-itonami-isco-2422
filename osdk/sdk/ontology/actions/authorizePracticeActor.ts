import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizePracticeActor {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    activeProposals: {
      displayName: 'ActiveProposals';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
      multiplicity: false;
      nullable: false;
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isAuthorized: {
      displayName: 'IsAuthorized';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastActiveAt: {
      displayName: 'LastActiveAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    role: {
      displayName: 'Role';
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
   * Grants or revokes authorization credentials for a practice actor to propose actions.
   */
  export interface Params {
    readonly activeProposals: ActionParam.PrimitiveType<'integer'>;

    readonly actorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAuthorized?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastActiveAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly role: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Grants or revokes authorization credentials for a practice actor to propose actions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizePracticeActor.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizePracticeActor.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Grants or revokes authorization credentials for a practice actor to propose actions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"integer">} activeProposals
 * @param {ActionParam.PrimitiveType<"string">} actorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAuthorized]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastActiveAt]
 * @param {ActionParam.PrimitiveType<"string">} role
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizePracticeActor extends ActionDefinition<authorizePracticeActor.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizePracticeActor';
    description: 'Grants or revokes authorization credentials for a practice actor to propose actions.';
    displayName: 'Authorize Practice Actor';
    modifiedEntities: {
      PracticeActor: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizePracticeActor.ParamsDefinition;
    rid: 'ri.action.authorize-practice-actor';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-practice-actor';

    signatures: authorizePracticeActor.Signatures;
  };
  apiName: 'authorizePracticeActor';
  type: 'action';
  unsanitizedApiName: 'authorize-practice-actor';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizePracticeActor: authorizePracticeActor = {
  apiName: 'authorizePracticeActor',
  type: 'action',
  unsanitizedApiName: 'authorize-practice-actor',
  osdkMetadata: $osdkMetadata,
};
