import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace enrollMemberOrganization {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualDuesZar: {
      displayName: 'AnnualDuesZar';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    joinedDate: {
      displayName: 'JoinedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    memberOrganizationName: {
      displayName: 'MemberOrganizationName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipId: {
      displayName: 'MembershipId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    membershipTier: {
      displayName: 'MembershipTier';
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
   * Create a new membership record for an organization joining Business Unity South Africa.
   */
  export interface Params {
    readonly annualDuesZar?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly joinedDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly memberOrganizationName: ActionParam.PrimitiveType<'string'>;

    readonly membershipId: ActionParam.PrimitiveType<'string'>;

    readonly membershipTier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new membership record for an organization joining Business Unity South Africa.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: enrollMemberOrganization.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<enrollMemberOrganization.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new membership record for an organization joining Business Unity South Africa.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualDuesZar]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} joinedDate
 * @param {ActionParam.PrimitiveType<"string">} memberOrganizationName
 * @param {ActionParam.PrimitiveType<"string">} membershipId
 * @param {ActionParam.PrimitiveType<"string">} membershipTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface enrollMemberOrganization extends ActionDefinition<enrollMemberOrganization.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'enrollMemberOrganization';
    description: 'Create a new membership record for an organization joining Business Unity South Africa.';
    displayName: 'Enroll Member Organization';
    modifiedEntities: {
      MembershipRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: enrollMemberOrganization.ParamsDefinition;
    rid: 'ri.action.enroll-member-organization';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'enroll-member-organization';

    signatures: enrollMemberOrganization.Signatures;
  };
  apiName: 'enrollMemberOrganization';
  type: 'action';
  unsanitizedApiName: 'enroll-member-organization';
  osdkMetadata: typeof $osdkMetadata;
}

export const enrollMemberOrganization: enrollMemberOrganization = {
  apiName: 'enrollMemberOrganization',
  type: 'action',
  unsanitizedApiName: 'enroll-member-organization',
  osdkMetadata: $osdkMetadata,
};
