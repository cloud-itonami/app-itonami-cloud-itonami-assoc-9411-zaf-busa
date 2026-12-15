import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { IndustryRule } from './IndustryRule.js';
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

export namespace FederationLink {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isReciprocal'
    | 'linkEstablishedAt'
    | 'linkId'
    | 'peerIso3166'
    | 'peerRepoSlug'
    | 'syncFrequencyHours'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly linkedRules: IndustryRule.ObjectSet;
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
     *   display name: 'IsReciprocal'
     */
    readonly isReciprocal: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkEstablishedAt'
     */
    readonly linkEstablishedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LinkId'
     */
    readonly linkId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'PeerIso3166'
     */
    readonly peerIso3166: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PeerRepoSlug'
     */
    readonly peerRepoSlug: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SyncFrequencyHours'
     */
    readonly syncFrequencyHours: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FederationLink, FederationLink.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FederationLink.Props = keyof FederationLink.Props,
  > = $Osdk.Instance<FederationLink, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FederationLink.Props = keyof FederationLink.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FederationLink extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FederationLink';
  primaryKeyApiName: 'linkId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FederationLink.ObjectSet;
    props: FederationLink.Props;
    linksType: FederationLink.Links;
    strictProps: FederationLink.StrictProps;
    requiredProps: 'linkId';
    apiName: 'FederationLink';
    description: 'A cross-repository link connecting this BUSA catalog to a peer ISIC 9411 association catalog in the cloud-itonami compliance-fact federation.';
    displayName: 'Federation Link';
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
      linkedRules: $ObjectMetadata.Link<IndustryRule, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'linkId';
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
       *   display name: 'IsReciprocal'
       */
      isReciprocal: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkEstablishedAt'
       */
      linkEstablishedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LinkId'
       */
      linkId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeerIso3166'
       */
      peerIso3166: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PeerRepoSlug'
       */
      peerRepoSlug: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SyncFrequencyHours'
       */
      syncFrequencyHours: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.FederationLink';
    status: 'ACTIVE';
    titleProperty: 'linkId';
    type: 'object';
    visibility: undefined;
  };
}

export const FederationLink = {
  type: 'object',
  apiName: 'FederationLink',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'linkId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FederationLink',
  },
} satisfies FederationLink & { internalDoNotUseMetadata: { rid: string } } as FederationLink;
