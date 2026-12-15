import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace establishFederationLink {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isReciprocal: {
      displayName: 'IsReciprocal';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    linkEstablishedAt: {
      displayName: 'LinkEstablishedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    linkId: {
      displayName: 'LinkId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    peerIso3166: {
      displayName: 'PeerIso3166';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    peerRepoSlug: {
      displayName: 'PeerRepoSlug';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    syncFrequencyHours: {
      displayName: 'SyncFrequencyHours';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Create a cross-repository federation link to a peer ISIC 9411 association catalog.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isReciprocal?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly linkEstablishedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly linkId: ActionParam.PrimitiveType<'string'>;

    readonly peerIso3166: ActionParam.PrimitiveType<'string'>;

    readonly peerRepoSlug: ActionParam.PrimitiveType<'string'>;

    readonly syncFrequencyHours?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a cross-repository federation link to a peer ISIC 9411 association catalog.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: establishFederationLink.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<establishFederationLink.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a cross-repository federation link to a peer ISIC 9411 association catalog.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isReciprocal]
 * @param {ActionParam.PrimitiveType<"timestamp">} linkEstablishedAt
 * @param {ActionParam.PrimitiveType<"string">} linkId
 * @param {ActionParam.PrimitiveType<"string">} peerIso3166
 * @param {ActionParam.PrimitiveType<"string">} peerRepoSlug
 * @param {ActionParam.PrimitiveType<"integer">} [syncFrequencyHours]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface establishFederationLink extends ActionDefinition<establishFederationLink.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'establishFederationLink';
    description: 'Create a cross-repository federation link to a peer ISIC 9411 association catalog.';
    displayName: 'Establish Federation Link';
    modifiedEntities: {
      FederationLink: {
        created: true;
        modified: false;
      };
    };
    parameters: establishFederationLink.ParamsDefinition;
    rid: 'ri.action.establish-federation-link';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'establish-federation-link';

    signatures: establishFederationLink.Signatures;
  };
  apiName: 'establishFederationLink';
  type: 'action';
  unsanitizedApiName: 'establish-federation-link';
  osdkMetadata: typeof $osdkMetadata;
}

export const establishFederationLink: establishFederationLink = {
  apiName: 'establishFederationLink',
  type: 'action',
  unsanitizedApiName: 'establish-federation-link',
  osdkMetadata: $osdkMetadata,
};
