import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace executeComplianceOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditLedgerRef: {
      displayName: 'AuditLedgerRef';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    initiatedAt: {
      displayName: 'InitiatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationType: {
      displayName: 'OperationType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    outcome: {
      displayName: 'Outcome';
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
   * Initiate and record a governed compliance operation within the market-entry workflow, writing to the audit ledger.
   */
  export interface Params {
    readonly auditLedgerRef?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly initiatedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationType: ActionParam.PrimitiveType<'string'>;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate and record a governed compliance operation within the market-entry workflow, writing to the audit ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: executeComplianceOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<executeComplianceOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate and record a governed compliance operation within the market-entry workflow, writing to the audit ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [auditLedgerRef]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} initiatedAt
 * @param {ActionParam.PrimitiveType<"string">} operationType
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface executeComplianceOperation extends ActionDefinition<executeComplianceOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'executeComplianceOperation';
    description: 'Initiate and record a governed compliance operation within the market-entry workflow, writing to the audit ledger.';
    displayName: 'Execute Compliance Operation';
    modifiedEntities: {
      ComplianceOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: executeComplianceOperation.ParamsDefinition;
    rid: 'ri.action.execute-compliance-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'execute-compliance-operation';

    signatures: executeComplianceOperation.Signatures;
  };
  apiName: 'executeComplianceOperation';
  type: 'action';
  unsanitizedApiName: 'execute-compliance-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const executeComplianceOperation: executeComplianceOperation = {
  apiName: 'executeComplianceOperation',
  type: 'action',
  unsanitizedApiName: 'execute-compliance-operation',
  osdkMetadata: $osdkMetadata,
};
