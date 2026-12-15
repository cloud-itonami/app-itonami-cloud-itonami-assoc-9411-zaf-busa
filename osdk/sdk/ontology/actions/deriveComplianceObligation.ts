import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deriveComplianceObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deadlineDays: {
      displayName: 'DeadlineDays';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastReviewDate: {
      displayName: 'LastReviewDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    membershipId: {
      displayName: 'MembershipId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    obligationDescription: {
      displayName: 'ObligationDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    obligationId: {
      displayName: 'ObligationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    penaltyAmountZar: {
      displayName: 'PenaltyAmountZar';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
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
   * Generate a compliance obligation from an existing industry rule and assign it to a member organization.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deadlineDays: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastReviewDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly membershipId?: ActionParam.PrimitiveType<'string'> | null;

    readonly obligationDescription: ActionParam.PrimitiveType<'string'>;

    readonly obligationId: ActionParam.PrimitiveType<'string'>;

    readonly penaltyAmountZar: ActionParam.PrimitiveType<'double'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a compliance obligation from an existing industry rule and assign it to a member organization.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deriveComplianceObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deriveComplianceObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a compliance obligation from an existing industry rule and assign it to a member organization.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} deadlineDays
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastReviewDate]
 * @param {ActionParam.PrimitiveType<"string">} [membershipId]
 * @param {ActionParam.PrimitiveType<"string">} obligationDescription
 * @param {ActionParam.PrimitiveType<"string">} obligationId
 * @param {ActionParam.PrimitiveType<"double">} penaltyAmountZar
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deriveComplianceObligation extends ActionDefinition<deriveComplianceObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deriveComplianceObligation';
    description: 'Generate a compliance obligation from an existing industry rule and assign it to a member organization.';
    displayName: 'Derive Compliance Obligation';
    modifiedEntities: {
      ComplianceObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: deriveComplianceObligation.ParamsDefinition;
    rid: 'ri.action.derive-compliance-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'derive-compliance-obligation';

    signatures: deriveComplianceObligation.Signatures;
  };
  apiName: 'deriveComplianceObligation';
  type: 'action';
  unsanitizedApiName: 'derive-compliance-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const deriveComplianceObligation: deriveComplianceObligation = {
  apiName: 'deriveComplianceObligation',
  type: 'action',
  unsanitizedApiName: 'derive-compliance-obligation',
  osdkMetadata: $osdkMetadata,
};
