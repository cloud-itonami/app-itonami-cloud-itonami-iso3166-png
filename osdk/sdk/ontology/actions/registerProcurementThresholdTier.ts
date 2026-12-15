import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerProcurementThresholdTier {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastAmendedAt: {
      displayName: 'LastAmendedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regulatoryInstrument: {
      displayName: 'RegulatoryInstrument';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    thresholdAmountKina: {
      displayName: 'ThresholdAmountKina';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    thresholdTier: {
      displayName: 'ThresholdTier';
      multiplicity: false;
      nullable: false;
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
   * Create or update a procurement-value threshold tier under Section 26(1) of the National Procurement Act 2018.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastAmendedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regulatoryInstrument: ActionParam.PrimitiveType<'string'>;

    readonly thresholdAmountKina: ActionParam.PrimitiveType<'double'>;

    readonly thresholdTier: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create or update a procurement-value threshold tier under Section 26(1) of the National Procurement Act 2018.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerProcurementThresholdTier.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerProcurementThresholdTier.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create or update a procurement-value threshold tier under Section 26(1) of the National Procurement Act 2018.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastAmendedAt]
 * @param {ActionParam.PrimitiveType<"string">} regulatoryInstrument
 * @param {ActionParam.PrimitiveType<"double">} thresholdAmountKina
 * @param {ActionParam.PrimitiveType<"integer">} thresholdTier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerProcurementThresholdTier extends ActionDefinition<registerProcurementThresholdTier.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerProcurementThresholdTier';
    description: 'Create or update a procurement-value threshold tier under Section 26(1) of the National Procurement Act 2018.';
    displayName: 'Register Procurement Threshold Tier';
    modifiedEntities: {
      ProcurementThreshold: {
        created: true;
        modified: false;
      };
    };
    parameters: registerProcurementThresholdTier.ParamsDefinition;
    rid: 'ri.action.register-procurement-threshold-tier';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-procurement-threshold-tier';

    signatures: registerProcurementThresholdTier.Signatures;
  };
  apiName: 'registerProcurementThresholdTier';
  type: 'action';
  unsanitizedApiName: 'register-procurement-threshold-tier';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerProcurementThresholdTier: registerProcurementThresholdTier = {
  apiName: 'registerProcurementThresholdTier',
  type: 'action',
  unsanitizedApiName: 'register-procurement-threshold-tier',
  osdkMetadata: $osdkMetadata,
};
