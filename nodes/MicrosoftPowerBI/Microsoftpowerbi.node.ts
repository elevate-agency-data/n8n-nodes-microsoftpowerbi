import {
	ApplicationError,
	INodeType,
	INodeTypeDescription,
	IExecuteFunctions,
	NodeApiError,
  NodeConnectionTypes,
	NodeOperationError
} from 'n8n-workflow';

export class Microsoftpowerbi implements INodeType {
	description: INodeTypeDescription = {
		name: 'microsoftpowerbi',
		displayName: 'Microsoft Power BI',
		group: ['transform'],
		version: 1,
		description: 'Use the Microsoft Power BI API',
    defaults:{ name: 'Microsoft Power BI' },
		icon: 'file:microsoftpowerbi.svg',
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		usableAsTool: true,
		credentials: [{	name: 'microsoftOAuth2Api', required: true}],
		properties: [
      {
        displayName: 'Resource',
        name: 'resource',
        type: 'options',
        noDataExpression: true,
        options: [
          { name: 'Admin', value: 'admin', description: 'Operations for working with administrative tasks' },
          { name: 'App', value: 'app', description: 'Operations for working with apps' },
          { name: 'Available Feature', value: 'availableFeature', description: 'Operations that return available features' },
          { name: 'Capacity', value: 'capacity', description: 'Operations for working with capacities' },
          { name: 'Dashboard', value: 'dashboard', description: 'Operations for working with dashboards' },
          { name: 'Dataflow', value: 'dataflow', description: 'Operations for working with dataflows' },
          { name: 'Dataflow Storage Account', value: 'dataflowStorageAccount', description: 'Operations for working with dataflow storage accounts' },
          { name: 'Dataset', value: 'dataset', description: 'Operations for working with datasets' },
          { name: 'Embed Token', value: 'embedToken', description: 'Operations for working with embed tokens' },
          { name: 'Gateway', value: 'gateway', description: 'Operations for working with gateways' },
          { name: 'Goal', value: 'goal', description: 'Operations for working with goals' },
          { name: 'Goal Note', value: 'goalNote', description: 'Operations for working with goals notes' },
          { name: 'Goal Value', value: 'goalValue', description: 'Operations for working with goal value' },
          { name: 'Goals Status Rule', value: 'goalsStatusRule', description: 'Operations for working with goals status rules' },
          { name: 'Group', value: 'group', description: 'Operations for working with groups' },
          { name: 'Import', value: 'import', description: 'Operations for working with imports' },
          { name: 'Pipeline', value: 'pipeline', description: 'Operations for working with deployment pipelines' },
          { name: 'Profile', value: 'profile', description: 'Operations for working with profiles' },
          { name: 'Push Dataset', value: 'pushDataset', description: 'Operations for working with push datasets' },
          { name: 'Report', value: 'report', description: 'Operations for working with reports' },
          { name: 'Scorecard', value: 'scorecard', description: 'Operations for working with scorecards' },
          { name: 'Template App', value: 'templateApp', description: 'Operations for working with template apps' },
          { name: 'User', value: 'user', description: 'Operations for working with users' }
        ],
        default: 'admin',
        required: true,
      },
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['admin'] } },
				options: [
					{ name: 'Add Power BI Encryption Key', value: 'adminAddPowerBiEncryptionKeyPost', action: 'Adds power bi encryption key', description: 'Adds an encryption key for power bi workspaces assigned to a capacity' },
					{ name: 'Add User As Admin In Group', value: 'adminAddUserAsAdminInGroupPost', action: 'Adds user as admin in group', description: 'Grants user permissions to the specified workspace' },
					{ name: 'Assign Workspaces To Capacity', value: 'adminAssignWorkspacesToCapacityPost', action: 'Assigns workspaces to capacity', description: 'Assigns the specified workspaces to the specified Premium capacity' },
					{ name: 'Delete Profile As Admin', value: 'adminProfileAsAdminDelete', action: 'Deletes profile as admin', description: 'Deletes the specified service principal profile' },
					{ name: 'Delete User As Admin In Group', value: 'adminUserAsAdminInGroupDelete', action: 'Deletes user as admin in group', description: 'Removes user permissions from the specified workspace' },
					{ name: 'Delete User As Admin in Pipeline', value: 'adminUserAsAdminInPipelineDelete', action: 'Deletes user as admin in pipeline', description: 'Removes user permissions from a specified deployment pipeline' },
					{ name: 'Export Dataflow As Admin', value: 'adminExportDataflowAsAdminGet', action: 'Exports dataflow as admin', description: 'Exports the definition for the specified dataflow to a JSON file' },
					{ name: 'Get Activity Events', value: 'adminActivityEventsGet', action: 'Gets activity events', description: 'Returns a list of audit activity events for a tenant' },
					{ name: 'Get App Users As Admin', value: 'adminAppUsersAsAdminGet', action: 'Gets app users as admin', description: 'Returns a list of users that have access to the specified app' },
					{ name: 'Get Apps As Admin', value: 'adminAppsAsAdminGet', action: 'Gets apps as admin', description: 'Returns a list of apps in the organization' },
					{ name: 'Get Capacities As Admin', value: 'adminCapacitiesAsAdminGet', action: 'Gets capacities as admin', description: 'Returns a list of capacities for the organization' },
					{ name: 'Get Capacity Users As Admin', value: 'adminCapacityUsersAsAdminGet', action: 'Gets capacity users as admin', description: 'Returns a list of users that have access to the specified workspace' },
					{ name: 'Get Dashboard Subscriptions As Admin', value: 'adminDashboardSubscriptionsAsAdminGet', action: 'Gets dashboard subscriptions as admin', description: 'Returns a list of dashboard subscriptions along with subscriber details (preview)' },
					{ name: 'Get Dashboard Users As Admin', value: 'adminDashboardUsersAsAdminGet', action: 'Gets dashboard users as admin', description: 'Returns a list of users that have access to the specified dashboard' },
					{ name: 'Get Dashboards As Admin', value: 'adminDashboardsAsAdminGet', action: 'Gets dashboards as admin', description: 'Returns a list of dashboards for the organization' },
					{ name: 'Get Dashboards In Group As Admin', value: 'adminDashboardsInGroupAsAdminGet', action: 'Gets dashboards in group as admin', description: 'Returns a list of dashboards from the specified workspace' },
					{ name: 'Get Dataflow Datasources As Admin', value: 'adminDataflowDatasourcesAsAdminGet', action: 'Gets dataflow datasources as admin', description: 'Returns a list of data sources for the specified dataflow' },
					{ name: 'Get Dataflow Users As Admin', value: 'adminDataflowUsersAsAdminGet', action: 'Gets dataflow users as admin', description: 'Returns a list of users that have access to the specified dataflow' },
					{ name: 'Get Dataflows As Admin', value: 'adminDataflowsAsAdminGet', action: 'Gets dataflows as admin', description: 'Returns a list of dataflows for the organization' },
					{ name: 'Get Dataflows In Group As Admin', value: 'adminDataflowsInGroupAsAdminGet', action: 'Gets dataflows in group as admin', description: 'Returns a list of dataflows from the specified workspace' },
					{ name: 'Get Dataset To Dataflows Links In Group As Admin', value: 'adminDatasetToDataflowsLinksInGroupAsAdminGet', action: 'Gets dataset to dataflows links in group as admin', description: 'Returns a list of upstream dataflows for datasets from the specified workspace' },
					{ name: 'Get Dataset Users As Admin', value: 'adminDatasetUsersAsAdminGet', action: 'Gets dataset users as admin', description: 'Returns a list of users that have access to the specified dataset' },
					{ name: 'Get Datasets As Admin', value: 'adminDatasetsAsAdminGet', action: 'Gets datasets as admin', description: 'Returns a list of datasets for the organization' },
					{ name: 'Get Datasets In Group As Admin', value: 'adminDatasetsInGroupAsAdminGet', action: 'Gets datasets in group as admin', description: 'Returns a list of datasets from the specified workspace' },
					{ name: 'Get Datasources As Admin', value: 'adminDatasourcesAsAdminGet', action: 'Gets datasources as admin', description: 'Returns a list of data sources for the specified dataset' },
					{ name: 'Get Group As Admin', value: 'adminGroupAsAdminGet', action: 'Gets group as admin', description: 'Returns a workspace for the organization' },
					{ name: 'Get Group Users As Admin', value: 'adminGroupUsersAsAdminGet', action: 'Gets group users as admin', description: 'Returns a list of users that have access to the specified workspace' },
					{ name: 'Get Groups As Admin', value: 'adminGroupsAsAdminGet', action: 'Gets groups as admin', description: 'Returns a list of workspaces for the organization' },
					{ name: 'Get Imports As Admin', value: 'adminImportsAsAdminGet', action: 'Gets imports as admin', description: 'Returns a list of imports for the organization' },
					{ name: 'Get Links Shared To Whole Organization', value: 'adminLinksSharedToWholeOrganizationGet', action: 'Gets links shared to whole organization', description: 'Returns a list of Power BI reports that are shared with the whole organization through links' },
					{ name: 'Get Modified Workspaces', value: 'adminModifiedWorkspacesGet', action: 'Gets modified workspaces', description: 'Gets a list of workspace IDs in the organization' },
					{ name: 'Get Pipeline Users As Admin', value: 'adminPipelineUsersAsAdminGet', action: 'Gets pipeline users as admin', description: 'Returns a list of users that have access to a specified deployment pipeline' },
					{ name: 'Get Pipelines As Admin', value: 'adminPipelinesAsAdminGet', action: 'Gets pipelines as admin', description: 'Returns a list of deployment pipelines for the organization' },
					{ name: 'Get Power BI Encryption Keys', value: 'adminPowerBiEncryptionKeysGet', action: 'Gets power BI encryption keys', description: 'Returns the encryption keys for the tenant' },
					{ name: 'Get Profiles As Admin', value: 'adminProfilesAsAdminGet', action: 'Gets profiles as admin', description: 'Returns a list of service principal profiles for the organization' },
					{ name: 'Get Published To Web', value: 'adminPublishedToWebGet', action: 'Gets published to web', description: 'Returns a list of Power BI items such as reports or dashboards that are published to the web' },
					{ name: 'Get Refreshable For Capacity', value: 'adminRefreshableForCapacityGet', action: 'Gets refreshable for capacity', description: 'Returns the specified refreshable for the specified capacity that the user has access to' },
					{ name: 'Get Refreshables', value: 'adminRefreshablesGet', action: 'Gets refreshables', description: 'Returns a list of refreshables for the organization within a capacity' },
					{ name: 'Get Refreshables For Capacity', value: 'adminRefreshablesForCapacityGet', action: 'Gets refreshables for capacity', description: 'Returns a list of refreshables for the specified capacity that the user has access to' },
					{ name: 'Get Report Subscriptions As Admin', value: 'adminReportSubscriptionsAsAdminGet', action: 'Gets report subscriptions as admin', description: 'Returns a list of report subscriptions along with subscriber details (preview)' },
					{ name: 'Get Report Users As Admin', value: 'adminReportUsersAsAdminGet', action: 'Gets report users as admin', description: 'Returns a list of users that have access to the specified report' },
					{ name: 'Get Reports As Admin', value: 'adminReportsAsAdminGet', action: 'Gets reports as admin', description: 'Returns a list of reports for the organization' },
					{ name: 'Get Reports In Group As Admin', value: 'adminReportsInGroupAsAdminGet', action: 'Gets reports in group as admin', description: 'Returns a list of reports from the specified workspace' },
					{ name: 'Get Scan Result', value: 'adminScanResultGet', action: 'Gets scan result', description: 'Gets the scan result for the specified scan' },
					{ name: 'Get Scan Status', value: 'adminScanStatusGet', action: 'Gets scan status', description: 'Gets the scan status for the specified scan' },
					{ name: 'Get Tiles As Admin', value: 'adminTilesAsAdminGet', action: 'Gets tiles as admin', description: 'Returns a list of tiles within the specified dashboard' },
					{ name: 'Get Unused Artifacts As Admin', value: 'adminUnusedArtifactsAsAdminGet', action: 'Gets unused artifacts as admin', description: 'Returns a list of datasets, reports, and dashboards that have not been used within 30 days for the specified workspace (preview)' },
					{ name: 'Get Upstream Dataflows In Group As Admin', value: 'adminUpstreamDataflowsInGroupAsAdminGet', action: 'Gets upstream dataflows in group as admin', description: 'Returns a list of upstream dataflows for the specified dataflow' },
					{ name: 'Get User Artifact Access As Admin', value: 'adminUserArtifactAccessAsAdminGet', action: 'Gets user artifact access as admin', description: 'Returns a list of Power BI items such as reports or dashboards that the specified user has access to' },
					{ name: 'Get User Subscriptions As Admin', value: 'adminUserSubscriptionsAsAdminGet', action: 'Gets user subscriptions as admin', description: 'Returns a list of subscriptions for the specified user (preview)' },
					{ name: 'Get Workspace Info', value: 'adminWorkspaceInfoPost', action: 'Gets workspace info', description: 'Initiates a call to receive metadata for the requested list of workspaces' },
					{ name: 'Remove Labels As Admin', value: 'adminRemoveLabelsAsAdminPost', action: 'Removes labels as admin', description: 'Remove sensitivity labels from Power BI items such as reports or dashboards by item ID' },
					{ name: 'Restore Deleted Group As Admin', value: 'adminRestoreDeletedGroupAsAdminPost', action: 'Restores deleted group as admin', description: 'Restores a deleted workspace' },
					{ name: 'Rotate Power BI Encryption Key', value: 'adminRotatePowerBiEncryptionKeyPost', action: 'Rotates power BI encryption key', description: 'Rotate the encryption key for Power BI workspaces assigned to a capacity' },
					{ name: 'Set Labels As Admin', value: 'adminSetLabelsAsAdminPost', action: 'Sets labels as admin', description: 'Set sensitivity labels on Power BI items such as reports or dashboards by item ID' },
					{ name: 'Unassign Workspaces From Capacity', value: 'adminUnassignWorkspacesFromCapacityPost', action: 'Unassigns workspaces from capacity', description: 'Unassigns the specified workspaces from capacity' },
					{ name: 'Update Capacity As Admin', value: 'adminUpdateCapacityAsAdminPatch', action: 'Updates capacity as admin', description: 'Changes specific capacity information' },
					{ name: 'Update Group As Admin', value: 'adminUpdateGroupAsAdminPatch', action: 'Updates group as admin', description: 'Updates the properties of the specified workspace' },
					{ name: 'Update User As Admin In Pipeline', value: 'adminUpdateUserAsAdminInPipelinePost', action: 'Updates user as admin in pipeline', description: 'Grants user permissions to a specified deployment pipeline' }
				],
				default: 'adminAddPowerBiEncryptionKeyPost'
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['app'] } },
				options: [
					{ name: 'Get App', value: 'appGet', action: 'Gets app', description: 'Returns the specified installed app' },
					{ name: 'Get Apps', value: 'appsGet', action: 'Gets apps', description: 'Returns a list of installed apps' },
					{ name: 'Get Dashboard', value: 'appDashboardGet', action: 'Gets dashboard', description: 'Returns the specified dashboard from the specified app' },
					{ name: 'Get Dashboards', value: 'appDashboardsGet', action: 'Gets dashboards', description: 'Returns a list of dashboards from the specified app' },
					{ name: 'Get Report', value: 'appReportGet', action: 'Gets report', description: 'Returns the specified report from the specified app' },
					{ name: 'Get Reports', value: 'appReportsGet', action: 'Gets reports', description: 'Returns a list of reports from the specified app' },
					{ name: 'Get Tile', value: 'appTileGet', action: 'Gets tile', description: 'Returns the specified tile within the specified dashboard from the specified app' },
					{ name: 'Get Tiles', value: 'appTilesGet', action: 'Gets tiles', description: 'Returns a list of tiles within the specified dashboard from the specified app' }
				],
				default: 'appGet',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['availableFeature'] } },
				options: [
					{ name: 'Get Available Feature By Name', value: 'availableFeatureByNameGet', action: 'Gets available feature by name', description: 'Returns the specified available feature for the user by name' },
					{ name: 'Get Available Features', value: 'availableFeaturesGet', action: 'Gets available features', description: 'Returns a list of available features for the user' }
				],
				default: 'availableFeatureByNameGet',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['capacity'] } },
				options: [
					{ name: 'Assign My Workspace To Capacity', value: 'capacityAssignMyWorkspacePost', action: 'Assigns my workspace to capacity', description: 'Assigns my workspace to the specified capacity' },
					{ name: 'Assign Workspace To Capacity', value: 'capacityAssignWorkspacePost', action: 'Assigns workspace to capacity', description: 'Assigns the specified workspace to the specified capacity' },
					{ name: 'Change Workload State', value: 'capacityChangeWorkloadStatePatch', action: 'Changes workload state', description: 'Changes the state of a specific workload to Enabled or Disabled' },
					{ name: 'Get Capacities', value: 'capacitiesGet', action: 'Gets capacities', description: 'Returns a list of capacities that the user has access to' },
					{ name: 'Get Capacity Assignment Status', value: 'capacityAssignmentStatusGet', action: 'Gets capacity assignment status', description: 'Gets the status of the assignment‑to‑capacity operation for the specified workspace' },
					{ name: 'Get My Workspace Capacity Assignment Status', value: 'capacityMyWorkspaceAssignmentStatusGet', action: 'Gets my workspace capacity assignment status', description: 'Gets the status of the my workspace assignment‑to‑capacity operation' },
					{ name: 'Get Refreshable For Capacity', value: 'capacityRefreshableForCapacityGet', action: 'Gets refreshable for capacity', description: 'Returns the specified refreshable for the specified capacity that the user has access to' },
					{ name: 'Get Refreshables', value: 'capacityRefreshablesGet', action: 'Gets refreshables', description: 'Returns a list of refreshables for all capacities that the user has access to' },
					{ name: 'Get Refreshables For Capacity', value: 'capacityRefreshablesForCapacityGet', action: 'Gets refreshables for capacity', description: 'Returns a list of refreshables for the specified capacity that the user has access to' },
					{ name: 'Get Workload', value: 'capacityWorkloadGet', action: 'Get workload', description: 'Returns the current state of a workload' },
					{ name: 'Get Workloads', value: 'capacityWorkloadsGet', action: 'Get workloads', description: 'Returns the current state of the specified capacity workloads' }
				],
				default: 'capacityAssignMyWorkspacePost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['dashboard'] } },
				options: [
					{ name: 'Add Dashboard', value: 'dashboardAddPost', action: 'Adds dashboard', description: 'Creates a new empty dashboard in My workspace' },
					{ name: 'Add Dashboard In Group', value: 'dashboardAddInGroupPost', action: 'Adds dashboard in group', description: 'Creates a new empty dashboard in the specified workspace' },
					{ name: 'Clone Tile', value: 'dashboardCloneTilePost', action: 'Clones tile', description: 'Clones the specified tile from My workspace' },
					{ name: 'Clone Tile In Group', value: 'dashboardCloneTileInGroupPost', action: 'Clones tile in group', description: 'Clones the specified tile from the specified workspace' },
					{ name: 'Delete Dashboard', value: 'dashboardDelete', action: 'Deletes dashboard', description: 'Deletes the specified dashboard from My workspace' },
					{ name: 'Delete Dashboard In Group', value: 'dashboardInGroupDelete', action: 'Deletes dashboard in group', description: 'Deletes the specified dashboard from the specified workspace' },
					{ name: 'Get Dashboard', value: 'dashboardGet', action: 'Gets dashboard', description: 'Returns the specified dashboard from My workspace' },
					{ name: 'Get Dashboard In Group', value: 'dashboardInGroupGet', action: 'Gets dashboard in group', description: 'Returns the specified dashboard from the specified workspace' },
					{ name: 'Get Dashboards', value: 'dashboardsGet', action: 'Gets dashboards', description: 'Returns a list of dashboards from My workspace' },
					{ name: 'Get Dashboards In Group', value: 'dashboardsInGroupGet', action: 'Gets dashboards in group', description: 'Returns a list of dashboards from the specified workspace' },
					{ name: 'Get Tile', value: 'dashboardTileGet', action: 'Gets tile', description: 'Returns the specified tile within the specified dashboard from My workspace' },
					{ name: 'Get Tile In Group', value: 'dashboardTileInGroupGet', action: 'Gets tile in group', description: 'Returns the specified tile within the specified dashboard from the specified workspace' },
					{ name: 'Get Tiles', value: 'dashboardTilesGet', action: 'Gets tiles', description: 'Returns a list of tiles within the specified dashboard from My workspace' },
					{ name: 'Get Tiles In Group', value: 'dashboardTilesInGroupGet', action: 'Gets tiles in group', description: 'Returns a list of tiles within the specified dashboard from the specified workspace' }
				],
				default: 'dashboardAddPost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['dataflow'] } },
				options: [
					{ name: 'Cancel Dataflow Transaction', value: 'dataflowCancelTransactionPost', action: 'Cancels dataflow transaction', description: 'Attempts to cancel the specified transactions' },
					{ name: 'Delete Dataflow', value: 'dataflowDelete', action: 'Deletes dataflow', description: 'Deletes a dataflow from Power BI data prep storage including its definition file and model' },
					{ name: 'Get Dataflow', value: 'dataflowGet', action: 'Gets dataflow', description: 'Exports the specified dataflow definition to a JSON file' },
					{ name: 'Get Dataflow Data Sources', value: 'dataflowDataSourcesGet', action: 'Gets dataflow data sources', description: 'Returns a list of data sources for the specified dataflow' },
					{ name: 'Get Dataflow Transactions', value: 'dataflowTransactionsGet', action: 'Gets dataflow transactions', description: 'Returns a list of transactions for the specified dataflow' },
					{ name: 'Get Dataflows', value: 'dataflowsGet', action: 'Gets dataflows', description: 'Returns a list of all dataflows from the specified workspace' },
					{ name: 'Get Upstream Dataflows In Group', value: 'dataflowUpstreamInGroupGet', action: 'Gets upstream dataflows in group', description: 'Returns a list of upstream dataflows for the specified dataflow' },
					{ name: 'Refresh Dataflow', value: 'dataflowRefreshPost', action: 'Refreshes dataflow', description: 'Triggers a refresh for the specified dataflow' },
					{ name: 'Update Dataflow', value: 'dataflowUpdatePatch', action: 'Updates dataflow', description: 'Updates dataflow properties capabilities and settings' },
					{ name: 'Update Refresh Schedule', value: 'dataflowUpdateRefreshSchedulePatch', action: 'Updates refresh schedule', description: 'Creates or updates the refresh schedule for a specified dataflow' }
				],
				default: 'dataflowCancelTransactionPost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['dataflowStorageAccount'] } },
				options: [
					{ name: 'Assign Workspace To Dataflow Storage', value: 'dataflowStorageAccountAssignWorkspacePost', action: 'Assigns workspace to dataflow storage', description: 'Assigns the specified workspace to the specified dataflow storage account' },
					{ name: 'Get Dataflow Storage Accounts', value: 'dataflowStorageAccountsGet', action: 'Gets dataflow storage accounts', description: 'Returns a list of dataflow storage accounts that the user has access to' }
				],
				default: 'dataflowStorageAccountAssignWorkspacePost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['dataset'] } },
				options: [
					{ name: 'Bind To Gateway', value: 'datasetBindToGatewayPost', action: 'Binds to gateway', description: 'Binds the specified dataset from my workspace to the specified gateway optionally with a given set of data source IDs' },
					{ name: 'Bind To Gateway In Group', value: 'datasetBindToGatewayInGroupPost', action: 'Binds to gateway in group', description: 'Binds the specified dataset from the specified workspace to the specified gateway optionally with a given set of data source IDs' },
					{ name: 'Cancel Refresh', value: 'datasetCancelRefreshDelete', action: 'Cancels refresh', description: 'Cancels the specified refresh operation for the specified dataset from my workspace' },
					{ name: 'Cancel Refresh In Group', value: 'datasetCancelRefreshInGroupDelete', action: 'Cancels refresh in group', description: 'Cancels the specified refresh operation for the specified dataset from the specified workspace' },
					{ name: 'Delete Dataset', value: 'datasetDelete', action: 'Deletes dataset', description: 'Deletes the specified dataset from my workspace' },
					{ name: 'Delete Dataset In Group', value: 'datasetInGroupDelete', action: 'Deletes dataset in group', description: 'Deletes the specified dataset from the specified workspace' },
					{ name: 'Discover Gateways', value: 'datasetDiscoverGatewaysGet', action: 'Discovers gateways', description: 'Returns a list of gateways that the specified dataset from my workspace can be bound to' },
					{ name: 'Discover Gateways In Group', value: 'datasetDiscoverGatewaysInGroupGet', action: 'Discovers gateways in group', description: 'Returns a list of gateways that the specified dataset from the specified workspace can be bound to' },
					{ name: 'Execute Queries', value: 'datasetExecuteQueriesPost', action: 'Executes queries', description: 'Executes data analysis expressions dax queries against the provided dataset' },
					{ name: 'Execute Queries In Group', value: 'datasetExecuteQueriesInGroupPost', action: 'Executes queries in group', description: 'Executes data analysis expressions dax queries against the provided dataset' },
					{ name: 'Get Dataset', value: 'datasetGet', action: 'Gets dataset', description: 'Returns the specified dataset from my workspace' },
					{ name: 'Get Dataset In Group', value: 'datasetInGroupGet', action: 'Gets dataset in group', description: 'Returns the specified dataset from the specified workspace' },
					{ name: 'Get Dataset To Dataflows Links In Group', value: 'datasetGetDatasetToDataflowsLinksInGroupGet', action: 'Gets dataset to dataflows links in group', description: 'Returns a list of upstream dataflows for datasets from the specified workspace' },
					{ name: 'Get Dataset Users', value: 'datasetUsersGet', action: 'Gets dataset users', description: 'Returns a list of principals that have access to the specified dataset' },
					{ name: 'Get Dataset Users In Group', value: 'datasetUsersInGroupGet', action: 'Gets dataset users in group', description: 'Returns a list of principals that have access to the specified dataset from the specified workspace' },
					{ name: 'Get Datasets', value: 'datasetsGet', action: 'Gets datasets', description: 'Returns a list of datasets from my workspace' },
					{ name: 'Get Datasets In Group', value: 'datasetsInGroupGet', action: 'Gets datasets in group', description: 'Returns a list of datasets from the specified workspace' },
					{ name: 'Get Datasources', value: 'datasetDatasourcesGet', action: 'Gets datasources', description: 'Returns a list of data sources for the specified dataset from my workspace' },
					{ name: 'Get Datasources In Group', value: 'datasetDatasourcesInGroupGet', action: 'Gets datasources in group', description: 'Returns a list of data sources for the specified dataset from the specified workspace' },
					{ name: 'Get Direct Query Refresh Schedule', value: 'datasetDirectQueryRefreshScheduleGet', action: 'Gets direct query refresh schedule', description: 'Returns the refresh schedule for a specified directquery or liveconnection dataset from my workspace' },
					{ name: 'Get Direct Query Refresh Schedule In Group', value: 'datasetDirectQueryRefreshScheduleInGroupGet', action: 'Gets direct query refresh schedule in group', description: 'Returns the refresh schedule for a specified directquery or liveconnection dataset from the specified workspace' },
					{ name: 'Get Gateway Datasources', value: 'datasetGatewayDatasourcesGet', action: 'Gets gateway datasources', description: 'Returns a list of gateway data sources for the specified dataset from my workspace' },
					{ name: 'Get Gateway Datasources In Group', value: 'datasetGatewayDatasourcesInGroupGet', action: 'Gets gateway datasources in group', description: 'Returns a list of gateway data sources for the specified dataset from the specified workspace' },
					{ name: 'Get Parameters', value: 'datasetParametersGet', action: 'Gets parameters', description: 'Returns a list of parameters for the specified dataset from my workspace' },
					{ name: 'Get Parameters In Group', value: 'datasetParametersInGroupGet', action: 'Gets parameters in group', description: 'Returns a list of parameters for the specified dataset from the specified workspace' },
					{ name: 'Get Query Scale Out Sync Status', value: 'datasetQueryScaleOutSyncStatusGet', action: 'Gets query scale out sync status', description: 'Returns the query scale-out sync status for the specified dataset from my workspace' },
					{ name: 'Get Query Scale Out Sync Status In Group', value: 'datasetQueryScaleOutSyncStatusInGroupGet', action: 'Gets query scale out sync status in group', description: 'Returns the query scale-out sync status for the specified dataset from the specified workspace' },
					{ name: 'Get Refresh Execution Details', value: 'datasetRefreshExecutionDetailsGet', action: 'Gets refresh execution details', description: 'Returns execution details of an enhanced refresh operation for the specified dataset from my workspace' },
					{ name: 'Get Refresh Execution Details In Group', value: 'datasetRefreshExecutionDetailsInGroupGet', action: 'Gets refresh execution details in group', description: 'Returns execution details of an enhanced refresh operation for the specified dataset from the specified workspace' },
					{ name: 'Get Refresh History', value: 'datasetRefreshHistoryGet', action: 'Gets refresh history', description: 'Returns the refresh history for the specified dataset from my workspace' },
					{ name: 'Get Refresh History In Group', value: 'datasetRefreshHistoryInGroupGet', action: 'Gets refresh history in group', description: 'Returns the refresh history for the specified dataset from the specified workspace' },
					{ name: 'Get Refresh Schedule', value: 'datasetRefreshScheduleGet', action: 'Gets refresh schedule', description: 'Returns the refresh schedule for the specified dataset from my workspace' },
					{ name: 'Get Refresh Schedule In Group', value: 'datasetRefreshScheduleInGroupGet', action: 'Gets refresh schedule in group', description: 'Returns the refresh schedule for the specified dataset from the specified workspace' },
					{ name: 'Grant Dataset User', value: 'datasetGrantUserPost', action: 'Grants dataset user permissions', description: 'Grants the specified user\'s permissions to the specified dataset' },
					{ name: 'Grant Dataset User In Group', value: 'datasetGrantUserInGroupPost', action: 'Grants dataset user permissions in group', description: 'Grants the specified user\'s permissions to the specified dataset in the specified workspace' },
					{ name: 'Refresh Dataset', value: 'datasetRefreshDatasetPost', action: 'Refreshes dataset', description: 'Triggers a refresh for the specified dataset from my workspace' },
					{ name: 'Refresh Dataset In Group', value: 'datasetRefreshDatasetInGroupPost', action: 'Refreshes dataset in group', description: 'Triggers a refresh for the specified dataset from the specified workspace' },
					{ name: 'Set All Dataset Connections', value: 'datasetSetAllDatasetConnectionsPost', action: 'Sets all dataset connections', description: 'Updates all connections for the specified dataset from my workspace' },
					{ name: 'Set All Dataset Connections In Group', value: 'datasetSetAllDatasetConnectionsInGroupPost', action: 'Sets all dataset connections in group', description: 'Updates all connections for the specified dataset from the specified workspace' },
					{ name: 'Take Over In Group', value: 'datasetTakeOverInGroupPost', action: 'Takes over in group', description: 'Transfers ownership over the specified dataset to the current authorized user' },
					{ name: 'Trigger Query Scale Out Sync', value: 'datasetTriggerQueryScaleOutSyncPost', action: 'Triggers query scale out sync', description: 'Triggers a query scale-out sync of read-only replicas for the specified dataset from my workspace' },
					{ name: 'Trigger Query Scale Out Sync In Group', value: 'datasetTriggerQueryScaleOutSyncInGroupPost', action: 'Triggers query scale out sync in group', description: 'Triggers a query scale-out sync of read-only replicas for the specified dataset from the specified workspace' },
					{ name: 'Update Dataset', value: 'datasetUpdateDatasetPatch', action: 'Updates dataset', description: 'Updates the properties for the specified dataset from my workspace' },
					{ name: 'Update Dataset In Group', value: 'datasetUpdateDatasetInGroupPatch', action: 'Updates dataset in group', description: 'Updates the properties for the specified dataset from the specified workspace' },
					{ name: 'Update Dataset User', value: 'datasetUpdateDatasetUserPut', action: 'Updates dataset user permissions', description: 'Updates the existing dataset permissions of the specified user to the specified permissions' },
					{ name: 'Update Dataset User In Group', value: 'datasetUpdateDatasetUserInGroupPut', action: 'Updates dataset user permissions in group', description: 'Updates the existing dataset permissions of the specified user to the specified permissions in the specified workspace' },
					{ name: 'Update Datasources', value: 'datasetUpdateDatasourcesPost', action: 'Updates datasources', description: 'Updates the data sources of the specified dataset from my workspace' },
					{ name: 'Update Datasources In Group', value: 'datasetUpdateDatasourcesInGroupPost', action: 'Updates datasources in group', description: 'Updates the data sources of the specified dataset from the specified workspace' },
					{ name: 'Update Direct Query Refresh Schedule', value: 'datasetUpdateDirectQueryRefreshSchedulePatch', action: 'Updates direct query refresh schedule', description: 'Updates the refresh schedule for a specified directquery or liveconnection dataset from my workspace' },
					{ name: 'Update Direct Query Refresh Schedule In Group', value: 'datasetUpdateDirectQueryRefreshScheduleInGroupPatch', action: 'Updates direct query refresh schedule in group', description: 'Updates the refresh schedule for a specified directquery or liveconnection dataset from the specified workspace' },
					{ name: 'Update Parameters', value: 'datasetUpdateParametersPost', action: 'Updates parameters', description: 'Updates the parameters values for the specified dataset from my workspace' },
					{ name: 'Update Parameters In Group', value: 'datasetUpdateParametersInGroupPost', action: 'Updates parameters in group', description: 'Updates the parameters values for the specified dataset from the specified workspace' },
					{ name: 'Update Refresh Schedule', value: 'datasetUpdateRefreshSchedulePatch', action: 'Updates refresh schedule', description: 'Updates the refresh schedule for the specified dataset from my workspace' },
					{ name: 'Update Refresh Schedule In Group', value: 'datasetUpdateRefreshScheduleInGroupPatch', action: 'Updates refresh schedule in group', description: 'Updates the refresh schedule for the specified dataset from the specified workspace' }
				],
				default: 'datasetBindToGatewayPost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['embedToken'] } },
				options: [
					{ name: 'Dashboards Generate Token In Group', value: 'embedTokenDashboardsGenerateTokenInGroupPost', action: 'Generates token for dashboards in group', description: 'Generates an embed token to view the specified dashboard from the specified workspace' },
					{ name: 'Generate Token', value: 'embedTokenGenerateTokenPost', action: 'Generates token', description: 'Generates an embed token for multiple reports, datasets and target workspaces' },
					{ name: 'Generate Token For Datasets In Group', value: 'embedTokenDatasetsGenerateTokenInGroupPost', action: 'Generates token for datasets in group', description: 'Generates an embed token based on the specified dataset from the specified workspace' },
					{ name: 'Generate Token For Report Creation In Group', value: 'embedTokenReportsGenerateTokenForCreateInGroupPost', action: 'Generates token for report creation in group', description: 'Generates an embed token to allow report creation in the specified workspace based on the specified dataset' },
					{ name: 'Generate Token For Reports In Group', value: 'embedTokenReportsGenerateTokenInGroupPost', action: 'Generates token for reports in group', description: 'Generates an embed token to view or edit the specified report from the specified workspace' },
					{ name: 'Generate Token For Tiles In Group', value: 'embedTokenTilesGenerateTokenInGroupPost', action: 'Generates token for tiles in group', description: 'Generates an embed token to view the specified tile from the specified workspace' }
				],
				default: 'embedTokenDashboardsGenerateTokenInGroupPost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['gateway'] } },
				options: [
					{ name: 'Add Datasource User', value: 'gatewayAddDatasourceUserPost', action: 'Adds datasource user', description: 'Grants or updates the permissions required to use the specified data source for the specified user' },
					{ name: 'Create Datasource', value: 'gatewayCreateDatasourcePost', action: 'Creates datasource', description: 'Creates a new data source on the specified on‑premises gateway' },
					{ name: 'Delete Datasource', value: 'gatewayDatasourceDelete', action: 'Deletes datasource', description: 'Deletes the specified data source from the specified gateway' },
					{ name: 'Delete Datasource User', value: 'gatewayDatasourceUserDelete', action: 'Deletes datasource user', description: 'Removes the specified user from the specified data source' },
					{ name: 'Get Datasource', value: 'gatewayDatasourceGet', action: 'Gets datasource', description: 'Returns the specified data source from the specified gateway' },
					{ name: 'Get Datasource Status', value: 'gatewayDatasourceStatusGet', action: 'Gets datasource status', description: 'Checks the connectivity status of the specified data source from the specified gateway' },
					{ name: 'Get Datasource Users', value: 'gatewayDatasourceUsersGet', action: 'Lists datasource users', description: 'Returns a list of users who have access to the specified data source' },
					{ name: 'Get Datasources', value: 'gatewayDatasourcesGet', action: 'Lists datasources', description: 'Returns a list of data sources from the specified gateway' },
					{ name: 'Get Gateway', value: 'gatewayGet', action: 'Gets gateway', description: 'Returns the specified gateway' },
					{ name: 'Get Gateways', value: 'gatewaysGet', action: 'Lists gateways', description: 'Returns a list of gateways for which the user is an admin' },
					{ name: 'Update Datasource', value: 'gatewayUpdateDatasourcePatch', action: 'Updates datasource', description: 'Updates the credentials of the specified data source from the specified gateway' }
				],
				default: 'gatewayAddDatasourceUserPost',
			},
			{
				displayName: 'Operation',
				name: 'operation',
				type: 'options',
				noDataExpression: true,
				displayOptions: { show: { resource: ['goal'] } },
				options: [
					{ name: 'Add Goal', value: 'goalAddPost', action: 'Adds goal', description: 'Adds a new goal to a scorecard' },
					{ name: 'Delete Goal By ID', value: 'goalByIdDelete', action: 'Deletes goal by ID', description: 'Deletes a goal from a scorecard by goal ID' },
					{ name: 'Delete Goal Current Value Connection', value: 'goalCurrentValueConnectionDelete', action: 'Deletes goal current value connection', description: 'Disconnects the current value of a goal' },
					{ name: 'Delete Goal Target Value Connection', value: 'goalTargetValueConnectionDelete', action: 'Deletes goal target value connection', description: 'Disconnects the target value of a goal' },
					{ name: 'Get Goal By ID', value: 'goalByIdGet', action: 'Gets goal by ID', description: 'Returns a goal by ID from a scorecard' },
					{ name: 'Get Goals', value: 'goalsGet', action: 'Gets goals', description: 'Returns a list of goals from a scorecard' },
					{ name: 'Get Refresh History', value: 'goalRefreshHistoryGet', action: 'Gets refresh history', description: 'Reads refresh history of a connected goal' },
					{ name: 'Refresh Goal Current Value', value: 'goalRefreshCurrentValuePost', action: 'Refreshes goal current value', description: 'Schedules a refresh of the connected value of a goal' },
					{ name: 'Refresh Goal Target Value', value: 'goalRefreshTargetValuePost', action: 'Refreshes goal target value', description: 'Schedules a refresh of the target value of a goal' },
					{ name: 'Update Goal By ID', value: 'goalUpdateByIdPatch', action: 'Updates goal by ID', description: 'Updates a goal by its ID' }
				],
				default: 'goalAddPost',
			},
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['goalNote'] } },
        options: [
          { name: 'Add Goal Note', value: 'goalNoteAddPost', action: 'Adds goal note', description: 'Adds a new note to a goal value check-in' },
          { name: 'Delete Goal Note By ID', value: 'goalNoteByIdDelete', action: 'Deletes goal note by ID', description: 'Deletes a goal value check-in note by ID' },
          { name: 'Update Goal Note By ID', value: 'goalNoteByIdPatch', action: 'Updates goal note by ID', description: 'Updates a goal value check-in note by ID' }
        ],
        default: 'goalNoteAddPost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['goalValue'] } },
        options: [
          { name: 'Create Goal Value', value: 'goalValueCreatePost', action: 'Creates goal value', description: 'Creates a new goal value check-in' },
          { name: 'Delete Goal Value By ID', value: 'goalValueByIdDelete', action: 'Deletes goal value by ID', description: 'Deletes a goal value check-in by a UTC date timestamp' },
          { name: 'Get Goal Value', value: 'goalValueGet', action: 'Gets goal values', description: 'Reads goal value check-ins' },
          { name: 'Get Goal Value By ID', value: 'goalValueByIdGet', action: 'Gets goal value by ID', description: 'Reads a goal value check-in by a UTC date timestamp' },
          { name: 'Update Goal Value By ID', value: 'goalValueByIdPatch', action: 'Updates goal value by ID', description: 'Updates a goal value check-in by a UTC date timestamp' }
        ],
        default: 'goalValueCreatePost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['goalsStatusRule'] } },
        options: [
          { name: 'Create Or Update Rule', value: 'goalsStatusRuleCreateOrUpdatePost', action: 'Creates or updates rules', description: 'Creates or updates status rules of a goal' },
          { name: 'Delete Rule', value: 'goalsStatusRuleDelete', action: 'Deletes rule', description: 'Removes status rule definitions from a goal' },
          { name: 'Get Rule', value: 'goalsStatusRuleGet', action: 'Gets rule', description: 'Returns status rules of a goal' }
        ],
        default: 'goalsStatusRuleCreateOrUpdatePost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['group'] } },
        options: [
          { name: 'Add Group User', value: 'groupAddUserPost', action: 'Adds group user', description: 'Grants the specified user the specified permissions to the specified workspace' },
          { name: 'Create Group', value: 'groupCreatePost', action: 'Creates group', description: 'Creates a new workspace' },
          { name: 'Delete Group', value: 'groupDelete', action: 'Deletes group', description: 'Deletes the specified workspace' },
          { name: 'Delete User In Group', value: 'groupUserInGroupDelete', action: 'Deletes user in group', description: 'Deletes the specified user permissions from the specified workspace' },
          { name: 'Get Group', value: 'groupGet', action: 'Gets group', description: 'Returns a specified workspace' },
          { name: 'Get Group Users', value: 'groupUsersGet', action: 'Gets group users', description: 'Returns a list of users that have access to the specified workspace' },
          { name: 'Get Groups', value: 'groupsGet', action: 'Gets groups', description: 'Returns a list of workspaces the user has access to' },
          { name: 'Update Group', value: 'groupUpdatePatch', action: 'Updates group', description: 'Updates a specified workspace' },
          { name: 'Update Group User', value: 'groupUpdateUserPut', action: 'Updates group user', description: 'Updates the specified user permissions to the specified workspace' }
        ],
        default: 'groupAddUserPost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['import'] } },
        options: [
          { name: 'Create Import', value: 'importCreatePost', action: 'Creates import', description: 'Creates new content in My workspace' },
          { name: 'Create Import In Group', value: 'importCreateInGroupPost', action: 'Creates import in group', description: 'Creates new content in the specified workspace' },
          { name: 'Create Temporary Upload Location', value: 'importCreateTemporaryUploadLocationPost', action: 'Creates temporary upload location', description: 'Creates a temporary blob storage upload location for importing large Power BI pbix files between 1 GB and 10 GB in size in My workspace' },
          { name: 'Create Temporary Upload Location In Group', value: 'importCreateTemporaryUploadLocationInGroupPost', action: 'Creates temporary upload location in group', description: 'Creates a temporary blob storage upload location for importing large Power BI pbix files between 1 GB and 10 GB in size in the specified workspace' },
          { name: 'Get Import', value: 'importGet', action: 'Gets import', description: 'Returns the specified import from My workspace' },
          { name: 'Get Import In Group', value: 'importInGroupGet', action: 'Gets import in group', description: 'Returns the specified import from the specified workspace' },
          { name: 'Get Imports', value: 'importsGet', action: 'Gets imports', description: 'Returns a list of imports from My workspace' },
          { name: 'Get Imports In Group', value: 'importsInGroupGet', action: 'Gets imports in group', description: 'Returns a list of imports from the specified workspace' }
        ],
        default: 'importCreatePost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['pipeline'] } },
        options: [
          { name: 'Assign Workspace', value: 'pipelineAssignWorkspacePost', action: 'Assigns workspace', description: 'Assigns the specified workspace to the specified deployment pipeline stage' },
          { name: 'Create Pipeline', value: 'pipelineCreatePost', action: 'Creates pipeline', description: 'Creates a new deployment pipeline' },
          { name: 'Delete Pipeline', value: 'pipelineDelete', action: 'Deletes pipeline', description: 'Deletes the specified deployment pipeline' },
          { name: 'Delete Pipeline User', value: 'pipelineUserDelete', action: 'Deletes pipeline user', description: 'Removes user permissions from the specified deployment pipeline' },
          { name: 'Deploy All', value: 'pipelineDeployAllPost', action: 'Deploys all', description: 'Deploys all supported items from the source stage of the specified deployment pipeline' },
          { name: 'Get Pipeline', value: 'pipelineGet', action: 'Gets pipeline', description: 'Returns the specified deployment pipeline' },
          { name: 'Get Pipeline Operation', value: 'pipelineOperationGet', action: 'Gets pipeline operation', description: 'Returns the details of the specified deploy operation for the specified deployment pipeline' },
          { name: 'Get Pipeline Operations', value: 'pipelineOperationsGet', action: 'Gets pipeline operations', description: 'Returns a list of the up-to-20 most recent deploy operations for the specified deployment pipeline' },
          { name: 'Get Pipeline Stage Artifacts', value: 'pipelineStageArtifactsGet', action: 'Gets pipeline stage artifacts', description: 'Returns the supported items from the workspace assigned to the specified stage of the specified deployment pipeline' },
          { name: 'Get Pipeline Stages', value: 'pipelineStagesGet', action: 'Gets pipeline stages', description: 'Returns the stages of the specified deployment pipeline' },
          { name: 'Get Pipeline Users', value: 'pipelineUsersGet', action: 'Gets pipeline users', description: 'Returns a list of users that have access to the specified deployment pipeline' },
          { name: 'Get Pipelines', value: 'pipelinesGet', action: 'Gets pipelines', description: 'Returns a list of deployment pipelines that the user has access to' },
          { name: 'Selective Deploy', value: 'pipelineSelectiveDeployPost', action: 'Deploys specified item', description: 'Deploys the specified items from the source stage of the specified deployment pipeline' },
          { name: 'Unassign Workspace', value: 'pipelineUnassignWorkspacePost', action: 'Unassigns workspace', description: 'Unassigns the workspace from the specified stage in the specified deployment pipeline' },
          { name: 'Update Pipeline', value: 'pipelineUpdatePatch', action: 'Updates pipeline', description: 'Updates the specified deployment pipeline' },
          { name: 'Update Pipeline User', value: 'pipelineUserUpdatePost', action: 'Updates pipeline user', description: 'Grants or updates user permissions for the specified deployment pipeline' }
        ],
        default: 'pipelineAssignWorkspacePost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['profile'] } },
        options: [
          { name: 'Create Profile', value: 'profileCreatePost', action: 'Creates profile', description: 'Creates a new service principal profile and creates a new profile that belongs to service principal caller' },
          { name: 'Delete Profile', value: 'profileDelete', action: 'Deletes profile', description: 'Deletes the specified service principal profile and deletes the specified profile if it exists and belongs to service principal caller' },
          { name: 'Get Profile', value: 'profileGet', action: 'Gets profile', description: 'Returns the specified service principal profile and returns the specified profile if it exists and belongs to service principal caller' },
          { name: 'Get Profiles', value: 'profilesGet', action: 'Gets profiles', description: 'Returns a list of service principal profiles and returns a list of profiles that belongs to service principal caller' },
          { name: 'Update Profile', value: 'profilePut', action: 'Updates profile', description: 'Updates the specified service principal profile name and updates the specified profile name if it exists and belongs to service principal caller' }
        ],
        default: 'profileCreatePost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['pushDataset'] } },
        options: [
          { name: 'Add Rows', value: 'pushDatasetAddRowsPost', action: 'Adds rows', description: 'Adds new data rows to the specified table within the specified dataset from My workspace' },
          { name: 'Add Rows In Group', value: 'pushDatasetAddRowsInGroupPost', action: 'Adds rows in group', description: 'Adds new data rows to the specified table within the specified dataset from the specified workspace' },
          { name: 'Create Dataset', value: 'pushDatasetCreateDatasetPost', action: 'Creates dataset', description: 'Creates a new dataset on My workspace' },
          { name: 'Create Dataset In Group', value: 'pushDatasetCreateDatasetInGroupPost', action: 'Creates dataset in group', description: 'Creates a new dataset in the specified workspace' },
          { name: 'Delete Rows', value: 'pushDatasetDeleteRowsDelete', action: 'Deletes rows', description: 'Deletes all rows from the specified table within the specified dataset from My workspace' },
          { name: 'Delete Rows In Group', value: 'pushDatasetDeleteRowsInGroupDelete', action: 'Deletes rows in group', description: 'Deletes all rows from the specified table within the specified dataset from the specified workspace' },
          { name: 'Get Tables', value: 'pushDatasetTablesGet', action: 'Gets tables', description: 'Returns a list of tables within the specified dataset from My workspace' },
          { name: 'Get Tables In Group', value: 'pushDatasetTablesInGroupGet', action: 'Gets tables in group', description: 'Returns a list of tables within the specified dataset from the specified workspace' },
          { name: 'Put Table', value: 'pushDatasetTablePut', action: 'Updates table', description: 'Updates the metadata and schema for the specified table within the specified dataset from My workspace' },
          { name: 'Put Table In Group', value: 'pushDatasetTableInGroupPut', action: 'Updates table in group', description: 'Updates the metadata and schema for the specified table within the specified dataset from the specified workspace' }
        ],
        default: 'pushDatasetAddRowsPost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['report'] } },
        options: [
          { name: 'Bind To Gateway', value: 'reportBindToGatewayPost', action: 'Binds to gateway', description: 'Binds the specified data source of the paginated report from my workspace to the specified gateway optionally with a given data source ID' },
          { name: 'Bind To Gateway In Group', value: 'reportBindToGatewayInGroupPost', action: 'Binds to gateway in group', description: 'Binds the specified data source of the paginated report from the specified workspace to the specified gateway optionally with a given data source ID' },
          { name: 'Clone Report', value: 'reportClonePost', action: 'Clones report', description: 'Clones the specified report from my workspace' },
          { name: 'Clone Report In Group', value: 'reportCloneInGroupPost', action: 'Clones report in group', description: 'Clones the specified report from the specified workspace' },
          { name: 'Delete Report', value: 'reportDeleteDelete', action: 'Deletes report', description: 'Deletes the specified report from my workspace' },
          { name: 'Delete Report In Group', value: 'reportDeleteInGroupDelete', action: 'Deletes report in group', description: 'Deletes the specified report from the specified workspace' },
          { name: 'Export Report', value: 'reportExportGet', action: 'Exports report', description: 'Exports the specified report from my workspace to a Power BI pbix or rdl file' },
          { name: 'Export Report In Group', value: 'reportExportInGroupGet', action: 'Exports report in group', description: 'Exports the specified report from the specified workspace to a Power BI pbix or rdl file' },
          { name: 'Export To File', value: 'reportExportToFilePost', action: 'Exports to file', description: 'Exports the specified report from my workspace to the requested file format' },
          { name: 'Export To File In Group', value: 'reportExportToFileInGroupPost', action: 'Exports to file in group', description: 'Exports the specified report from the specified workspace to the requested file format' },
          { name: 'Get Datasources', value: 'reportDatasourcesGet', action: 'Gets datasources', description: 'Returns a list of data sources for the specified paginated report RDL from my workspace' },
          { name: 'Get Datasources In Group', value: 'reportDatasourcesInGroupGet', action: 'Gets datasources in group', description: 'Returns a list of data sources for the specified paginated report RDL from the specified workspace' },
          { name: 'Get Export To File Status', value: 'reportExportToFileStatusGet', action: 'Gets export to file status', description: 'Returns the current status of the export to file job for the specified report from my workspace' },
          { name: 'Get Export To File Status In Group', value: 'reportExportToFileStatusInGroupGet', action: 'Gets export to file status in group', description: 'Returns the current status of the export to file job for the specified report from the specified workspace' },
          { name: 'Get File Of Export To File', value: 'reportFileOfExportToFileGet', action: 'Gets file of export to file', description: 'Returns the file from the export to file job for the specified report from my workspace' },
          { name: 'Get File Of Export To File In Group', value: 'reportFileOfExportToFileInGroupGet', action: 'Gets file of export to file in group', description: 'Returns the file from the export to file job for the specified report from the specified workspace' },
          { name: 'Get Page', value: 'reportPageGet', action: 'Gets page', description: 'Returns the specified page within the specified report from my workspace' },
          { name: 'Get Page In Group', value: 'reportPageInGroupGet', action: 'Gets page in group', description: 'Returns the specified page within the specified report from the specified workspace' },
          { name: 'Get Pages', value: 'reportPagesGet', action: 'Gets pages', description: 'Returns a list of pages within the specified report from my workspace' },
          { name: 'Get Pages In Group', value: 'reportPagesInGroupGet', action: 'Gets pages in group', description: 'Returns a list of pages within the specified report from the specified workspace' },
          { name: 'Get Report', value: 'reportGet', action: 'Gets report', description: 'Returns the specified report from my workspace' },
          { name: 'Get Report In Group', value: 'reportInGroupGet', action: 'Gets report in group', description: 'Returns the specified report from the specified workspace' },
          { name: 'Get Reports', value: 'reportsGet', action: 'Gets reports', description: 'Returns a list of reports from my workspace' },
          { name: 'Get Reports In Group', value: 'reportsInGroupGet', action: 'Gets reports in group', description: 'Returns a list of reports from the specified workspace' },
          { name: 'Rebind Report', value: 'reportRebindPost', action: 'Rebind report', description: 'Rebinds the specified report from my workspace to the specified dataset' },
          { name: 'Rebind Report In Group', value: 'reportRebindInGroupPost', action: 'Rebind report in group', description: 'Rebinds the specified report from the specified workspace to the specified dataset' },
          { name: 'Take Over In Group', value: 'reportTakeOverInGroupPost', action: 'Takes over in group', description: 'Transfers ownership of the data sources for the specified paginated report (RDL) to the current authorized user' },
          { name: 'Update Datasources', value: 'reportUpdateDatasourcesPost', action: 'Updates datasources', description: 'Updates the data sources of the specified paginated report (RDL) from my workspace' },
          { name: 'Update Datasources In Group', value: 'reportUpdateDatasourcesInGroupPost', action: 'Updates datasources in group', description: 'Updates the data sources of the specified paginated report (RDL) from the specified workspace' },
          { name: 'Update Report Content', value: 'reportUpdateContentPost', action: 'Updates report content', description: 'Updates the content of the specified report from my workspace with the content of a specified source report' },
          { name: 'Update Report Content In Group', value: 'reportUpdateContentInGroupPost', action: 'Updates report content in group', description: 'Updates the content of the specified report from the specified workspace with the content of a specified source report' }
        ],
        default: 'reportBindToGatewayPost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['scorecard'] } },
        options: [
          { name: 'Create Scorecard', value: 'scorecardCreatePost', action: 'Creates a new scorecard', description: 'Creates a new scorecard by POST' },
          { name: 'Delete Scorecard By ID', value: 'scorecardDeleteByIdDelete', action: 'Deletes a scorecard by ID', description: 'Deletes a scorecard by its ID' },
          { name: 'Get Scorecard By ID', value: 'scorecardGetByIdGet', action: 'Gets scorecard by ID', description: 'Retrieves a scorecard with the specified ID' },
          { name: 'Get Scorecard By Report ID', value: 'scorecardGetByReportIdGet', action: 'Gets scorecard by report ID', description: 'Reads a scorecard associated with an internal report ID' },
          { name: 'List Scorecards', value: 'scorecardListGet', action: 'Lists scorecards', description: 'Returns a list of scorecards from a workspace' },
          { name: 'Move Goals', value: 'scorecardMoveGoalsPost', action: 'Moves goals', description: 'Moves goals within the scorecard (changes their ranks and parents)' },
          { name: 'Update Scorecard By ID', value: 'scorecardUpdateByIdPatch', action: 'Updates scorecard by ID', description: 'Updates a scorecard by its ID' }
        ],
        default: 'scorecardCreatePost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['templateApp'] } },
        options: [
          { name: 'Create Install Ticket', value: 'templateAppCreateInstallTicketPost', action: 'Creates an install ticket', description: 'Generates an installation ticket for the automated install flow of the specified template app' }
        ],
        default: 'templateAppCreateInstallTicketPost',
      },
      {
        displayName: 'Operation',
        name: 'operation',
        type: 'options',
        noDataExpression: true,
        displayOptions: { show: { resource: ['user'] } },
        options: [
          { name: 'Refresh User Permissions', value: 'userRefreshUserPermissionsPost', action: 'Refreshes user permissions', description: 'When a user is granted permissions to a workspace, app, or Power BI item (such as a report or a dashboard), the new permissions might not be immediately available through API calls' }
        ],
        default: 'userRefreshUserPermissionsPost',
      },
      {
				displayName: 'App ID',
				name: 'appId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the app',
        displayOptions:{ show:{ operation:[
					'adminAppUsersAsAdminGet',
					'appGet',
					'appDashboardGet',
					'appDashboardsGet',
					'appReportGet',
					'appReportsGet',
					'appTileGet',
					'appTilesGet'
        ] } }
			},
      {
				displayName: 'Capacity ID',
				name: 'capacityId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the capacity',
        displayOptions:{ show:{ operation:[
					'adminCapacityUsersAsAdminGet',
					'adminRefreshableForCapacityGet',
					'adminRefreshablesForCapacityGet',
					'adminUpdateCapacityAsAdminPatch',
					'capacityChangeWorkloadStatePatch',
					'capacityRefreshableForCapacityGet',
					'capacityRefreshablesForCapacityGet',
					'capacityWorkloadGet',
					'capacityWorkloadsGet'
        ] } }
			},
      {
				displayName: 'Dashboard ID',
				name: 'dashboardId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the dataset',
        displayOptions:{ show:{ operation:[
					'adminDashboardSubscriptionsAsAdminGet',
					'adminDashboardUsersAsAdminGet',
					'adminTilesAsAdminGet',
					'appDashboardGet',
					'appTileGet',
					'appTilesGet',
					'dashboardCloneTilePost',
					'dashboardCloneTileInGroupPost',
					'dashboardDelete',
					'dashboardInGroupDelete',
					'dashboardGet',
					'dashboardInGroupGet',
					'dashboardTileGet',
					'dashboardTileInGroupGet',
					'dashboardTilesGet',
					'dashboardTilesInGroupGet',
          'embedTokenDashboardsGenerateTokenInGroupPost',
					'embedTokenTilesGenerateTokenInGroupPost'
        ] } }
			},
      {
				displayName: 'Dataflow ID',
				name: 'dataflowId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the dataflow',
        displayOptions:{ show:{ operation:[
					'adminExportDataflowAsAdminGet',
					'adminDataflowDatasourcesAsAdminGet',
					'adminDataflowUsersAsAdminGet',
					'adminUpstreamDataflowsInGroupAsAdminGet',
          'dataflowDelete',
					'dataflowGet',
					'dataflowDataSourcesGet',
					'dataflowTransactionsGet',
					'dataflowUpstreamInGroupGet',
					'dataflowRefreshPost',
					'dataflowUpdatePatch',
					'dataflowUpdateRefreshSchedulePatch'
        ] } }
			},
      {
				displayName: 'Dataset ID',
				name: 'datasetId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the dataset',
        displayOptions:{ show:{ operation:[
					'adminDatasetUsersAsAdminGet',
					'adminDatasourcesAsAdminGet',
					'datasetBindToGatewayPost',
					'datasetBindToGatewayInGroupPost',
					'datasetCancelRefreshDelete',
					'datasetCancelRefreshInGroupDelete',
					'datasetDelete',
					'datasetInGroupDelete',
					'datasetDiscoverGatewaysGet',
					'datasetDiscoverGatewaysInGroupGet',
					'datasetExecuteQueriesPost',
					'datasetExecuteQueriesInGroupPost',
					'datasetGet',
					'datasetInGroupGet',
					'datasetUsersGet',
					'datasetUsersInGroupGet',
					'datasetDatasourcesGet',
					'datasetDatasourcesInGroupGet',
					'datasetDirectQueryRefreshScheduleGet',
					'datasetDirectQueryRefreshScheduleInGroupGet',
					'datasetGatewayDatasourcesGet',
					'datasetGatewayDatasourcesInGroupGet',
					'datasetParametersGet',
					'datasetParametersInGroupGet',
					'datasetQueryScaleOutSyncStatusGet',
					'datasetQueryScaleOutSyncStatusInGroupGet',
					'datasetRefreshExecutionDetailsGet',
					'datasetRefreshExecutionDetailsInGroupGet',
					'datasetRefreshHistoryGet',
					'datasetRefreshHistoryInGroupGet',
					'datasetRefreshScheduleGet',
					'datasetRefreshScheduleInGroupGet',
					'datasetGrantUserPost',
					'datasetGrantUserInGroupPost',
					'datasetRefreshDatasetPost',
					'datasetRefreshDatasetInGroupPost',
					'datasetSetAllDatasetConnectionsPost',
					'datasetSetAllDatasetConnectionsInGroupPost',
					'datasetTakeOverInGroupPost',
					'datasetTriggerQueryScaleOutSyncPost',
					'datasetTriggerQueryScaleOutSyncInGroupPost',
					'datasetUpdateDatasetPatch',
					'datasetUpdateDatasetInGroupPatch',
					'datasetUpdateDatasetUserPut',
					'datasetUpdateDatasetUserInGroupPut',
					'datasetUpdateDatasourcesPost',
					'datasetUpdateDatasourcesInGroupPost',
					'datasetUpdateDirectQueryRefreshSchedulePatch',
					'datasetUpdateDirectQueryRefreshScheduleInGroupPatch',
					'datasetUpdateParametersPost',
					'datasetUpdateParametersInGroupPost',
					'datasetUpdateRefreshSchedulePatch',
					'datasetUpdateRefreshScheduleInGroupPatch',
					'embedTokenDatasetsGenerateTokenInGroupPost',
          'pushDatasetAddRowsPost',
          'pushDatasetAddRowsInGroupPost',
          'pushDatasetDeleteRowsDelete',
          'pushDatasetDeleteRowsInGroupDelete',
          'pushDatasetTablesGet',
          'pushDatasetTablesInGroupGet',
          'pushDatasetTablePut',
          'pushDatasetTableInGroupPut'
        ] } }
			},
      {
				displayName: 'Datasource ID',
				name: 'datasourceId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the datasource',
        displayOptions:{ show:{ operation:[
          'gatewayAddDatasourceUserPost',
					'gatewayDatasourceDelete',
					'gatewayDatasourceUserDelete',
					'gatewayDatasourceGet',
					'gatewayDatasourceStatusGet',
					'gatewayDatasourceUsersGet',
					'gatewayUpdateDatasourcePatch'
        ] } }
			},
			{
				displayName: 'Email Adress',
				name: 'emailAdress',
				type: 'string',
				default: '',
        description: 'The user email address or the object ID of the service principal',
        displayOptions:{ show:{ operation:[
					'gatewayDatasourceUserDelete'
        ] } }
			},
			{
				displayName: 'Export ID',
				name: 'exportId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the export',
        displayOptions:{ show:{ operation:[
          'reportExportToFileStatusGet',
          'reportExportToFileStatusInGroupGet',
          'reportFileOfExportToFileGet',
          'reportFileOfExportToFileInGroupGet'
        ] } }
			},
			{
				displayName: 'Feature Name',
				name: 'featureName',
				type: 'string',
				default: '',
        description: 'The name of the future',
        displayOptions:{ show:{ operation:[
          'availableFeatureByNameGet'
        ] } }
			},
			{
				displayName: 'Gateway ID',
				name: 'gatewayId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the gateway',
        displayOptions:{ show:{ operation:[
					'gatewayAddDatasourceUserPost',
					'gatewayCreateDatasourcePost',
					'gatewayDatasourceDelete',
					'gatewayDatasourceUserDelete',
					'gatewayDatasourceGet',
					'gatewayDatasourceStatusGet',
					'gatewayDatasourceUsersGet',
					'gatewayDatasourcesGet',
					'gatewayGet',
					'gatewayUpdateDatasourcePatch'
        ] } }
			},
			{
				displayName: 'Goal ID',
				name: 'goalId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the goal',
        displayOptions:{ show:{ operation:[
					'goalByIdDelete',
					'goalCurrentValueConnectionDelete',
					'goalTargetValueConnectionDelete',
					'goalByIdGet',
					'goalRefreshHistoryGet',
					'goalRefreshCurrentValuePost',
					'goalRefreshTargetValuePost',
					'goalUpdateByIdPatch',
          'goalNoteAddPost',
          'goalNoteByIdDelete',
          'goalNoteByIdPatch',
          'goalValueCreatePost',
          'goalValueByIdDelete',
          'goalValueGet',
          'goalValueByIdGet',
          'goalValueByIdPatch',
          'goalsStatusRuleCreateOrUpdatePost',
          'goalsStatusRuleDelete',
          'goalsStatusRuleGet'
        ] } }
			},
			{
				displayName: 'Group ID',
				name: 'groupId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the group',
        displayOptions:{ show:{ operation:[
					'adminAddUserAsAdminInGroupPost',
					'adminUserAsAdminInGroupDelete',
					'adminDashboardsInGroupAsAdminGet',
					'adminDataflowsInGroupAsAdminGet',
					'adminDatasetToDataflowsLinksInGroupAsAdminGet',
					'adminDatasetsInGroupAsAdminGet',
					'adminGroupAsAdminGet',
					'adminGroupUsersAsAdminGet',
					'adminReportsInGroupAsAdminGet',
					'adminUnusedArtifactsAsAdminGet',
					'adminUpstreamDataflowsInGroupAsAdminGet',
					'adminRestoreDeletedGroupAsAdminPost',
					'adminUpdateGroupAsAdminPatch',
					'capacityAssignWorkspacePost',
					'capacityAssignmentStatusGet',
					'dashboardAddInGroupPost',
					'dashboardCloneTileInGroupPost',
					'dashboardInGroupDelete',
					'dashboardInGroupGet',
					'dashboardsInGroupGet',
					'dashboardTileInGroupGet',
					'dashboardTilesInGroupGet',
					'dataflowCancelTransactionPost',
					'dataflowDelete',
					'dataflowGet',
					'dataflowDataSourcesGet',
					'dataflowTransactionsGet',
					'dataflowsGet',
					'dataflowUpstreamInGroupGet',
					'dataflowRefreshPost',
					'dataflowUpdatePatch',
					'dataflowUpdateRefreshSchedulePatch',
					'dataflowStorageAccountAssignWorkspacePost',
					'datasetBindToGatewayInGroupPost',
					'datasetCancelRefreshInGroupDelete',
					'datasetInGroupDelete',
					'datasetDiscoverGatewaysInGroupGet',
					'datasetExecuteQueriesInGroupPost',
					'datasetInGroupGet',
					'datasetGetDatasetToDataflowsLinksInGroupGet',
					'datasetUsersInGroupGet',
					'datasetsInGroupGet',
					'datasetDatasourcesInGroupGet',
					'datasetDirectQueryRefreshScheduleInGroupGet',
					'datasetGatewayDatasourcesInGroupGet',
					'datasetParametersInGroupGet',
					'datasetQueryScaleOutSyncStatusInGroupGet',
					'datasetRefreshExecutionDetailsInGroupGet',
					'datasetRefreshHistoryInGroupGet',
					'datasetRefreshScheduleInGroupGet',
					'datasetGrantUserInGroupPost',
					'datasetRefreshDatasetInGroupPost',
					'datasetSetAllDatasetConnectionsInGroupPost',
					'datasetTakeOverInGroupPost',
					'datasetTriggerQueryScaleOutSyncInGroupPost',
					'datasetUpdateDatasetInGroupPatch',
					'datasetUpdateDatasetUserInGroupPut',
					'datasetUpdateDatasourcesInGroupPost',
					'datasetUpdateDirectQueryRefreshScheduleInGroupPatch',
					'datasetUpdateParametersInGroupPost',
					'datasetUpdateRefreshScheduleInGroupPatch',
					'embedTokenDashboardsGenerateTokenInGroupPost',
					'embedTokenDatasetsGenerateTokenInGroupPost',
					'embedTokenReportsGenerateTokenForCreateInGroupPost',
					'embedTokenReportsGenerateTokenInGroupPost',
					'embedTokenTilesGenerateTokenInGroupPost',
					'goalAddPost',
					'goalByIdDelete',
					'goalCurrentValueConnectionDelete',
					'goalTargetValueConnectionDelete',
					'goalByIdGet',
					'goalsGet',
					'goalRefreshHistoryGet',
					'goalRefreshCurrentValuePost',
					'goalRefreshTargetValuePost',
					'goalUpdateByIdPatch',
          'goalNoteAddPost',
          'goalNoteByIdDelete',
          'goalNoteByIdPatch',
          'goalValueCreatePost',
          'goalValueByIdDelete',
          'goalValueGet',
          'goalValueByIdGet',
          'goalValueByIdPatch',
          'goalsStatusRuleCreateOrUpdatePost',
          'goalsStatusRuleDelete',
          'goalsStatusRuleGet',
          'groupAddUserPost',
          'groupDelete',
          'groupUserInGroupDelete',
          'groupGet',
          'groupUsersGet',
          'groupUpdatePatch',
          'groupUpdateUserPut',
          'importCreateInGroupPost',
          'importCreateTemporaryUploadLocationInGroupPost',					
          'importInGroupGet',
          'importsInGroupGet',
          'pushDatasetAddRowsInGroupPost',
          'pushDatasetCreateDatasetInGroupPost',
          'pushDatasetDeleteRowsInGroupDelete',
          'pushDatasetTablesInGroupGet',
          'pushDatasetTableInGroupPut',
          'reportBindToGatewayInGroupPost',
          'reportCloneInGroupPost',
          'reportDeleteInGroupDelete',
          'reportExportInGroupGet',
          'reportExportToFileInGroupPost',
          'reportDatasourcesInGroupGet',
          'reportExportToFileStatusInGroupGet',
          'reportFileOfExportToFileInGroupGet',
          'reportPageInGroupGet',
          'reportPagesInGroupGet',
          'reportInGroupGet',
          'reportsInGroupGet',
          'reportRebindInGroupPost',
          'reportTakeOverInGroupPost',
          'reportUpdateDatasourcesInGroupPost',
          'reportUpdateContentInGroupPost',
          'scorecardCreatePost',
          'scorecardDeleteByIdDelete',
          'scorecardGetByIdGet',
          'scorecardGetByReportIdGet',
          'scorecardListGet',
          'scorecardMoveGoalsPost',
          'scorecardUpdateByIdPatch'
        ] } }
			},
			{
				displayName: 'Identifier',
				name: 'identifier',
				type: 'string',
				default: '',
        description: 'To delete user pipeline permissions provide the user principal name (UPN) of the user. To delete a service principal or a security group\'s pipeline permissions, provide the Object ID of the service principal or security group.',
        displayOptions:{ show:{ operation:[
					'adminUserAsAdminInPipelineDelete',
          'pipelineUserDelete'
        ] } }
			},
			{
				displayName: 'Import ID',
				name: 'importId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the import',
        displayOptions:{ show:{ operation:[
          'importGet',
          'importInGroupGet'
        ] } }
			},
			{
				displayName: 'Note ID',
				name: 'noteId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the note',
        displayOptions:{ show:{ operation:[
          'goalNoteByIdDelete',
          'goalNoteByIdPatch'
        ] } }
			},
			{
				displayName: 'Operation ID',
				name: 'operationId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the operation',
        displayOptions:{ show:{ operation:[
          'pipelineOperationGet'
        ] } }
			},
			{
				displayName: 'Pipeline ID',
				name: 'pipelineId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the pipeline',
        displayOptions:{ show:{ operation:[
					'adminUserAsAdminInPipelineDelete',
					'adminPipelineUsersAsAdminGet',
					'adminUpdateUserAsAdminInPipelinePost',
          'pipelineAssignWorkspacePost',
          'pipelineDelete',
          'pipelineUserDelete',
          'pipelineDeployAllPost',
          'pipelineGet',
          'pipelineOperationGet',
          'pipelineOperationsGet',
          'pipelineStageArtifactsGet',
          'pipelineStagesGet',
          'pipelineUsersGet',
          'pipelineSelectiveDeployPost',
          'pipelineUnassignWorkspacePost',
          'pipelineUpdatePatch',
          'pipelineUserUpdatePost'
        ] } }
			},
			{
				displayName: 'Profile ID',
				name: 'profileId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the profil',
        displayOptions:{ show:{ operation:[
					'adminProfileAsAdminDelete',
          'profileDelete',
          'profileGet',
          'profilePut'
        ] } }
			},
			{
				displayName: 'Refresh ID',
				name: 'refreshId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the refresh',
        displayOptions:{ show:{ operation:[
          'datasetCancelRefreshDelete',
					'datasetCancelRefreshInGroupDelete',
					'datasetRefreshExecutionDetailsGet',
					'datasetRefreshExecutionDetailsInGroupGet'
        ] } }
			},
			{
				displayName: 'Refreshable ID',
				name: 'refreshableId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the refresh',
        displayOptions:{ show:{ operation:[
					'adminRefreshableForCapacityGet',
          'capacityRefreshableForCapacityGet'
        ] } }
			},
			{
				displayName: 'Report ID',
				name: 'reportId',
				type: 'string',
				default: '',
        description: 'The ID of the internal report associated with the scorecard',
        displayOptions:{ show:{ operation:[
					'adminReportSubscriptionsAsAdminGet',
					'adminReportUsersAsAdminGet',
					'appReportGet',
					'embedTokenReportsGenerateTokenInGroupPost',
          'reportBindToGatewayPost',
          'reportBindToGatewayInGroupPost',
          'reportClonePost',
          'reportCloneInGroupPost',
          'reportDeleteDelete',
          'reportDeleteInGroupDelete',
          'reportExportInGroupGet',
          'reportExportGet',
          'reportExportToFilePost',
          'reportExportToFileInGroupPost',
          'reportDatasourcesGet',
          'reportDatasourcesInGroupGet',
          'reportExportToFileStatusGet',
          'reportExportToFileStatusInGroupGet',
          'reportFileOfExportToFileGet',
          'reportFileOfExportToFileInGroupGet',
          'reportPageGet',
          'reportPageInGroupGet',
          'reportPagesGet',
          'reportPagesInGroupGet',
          'reportGet',
          'reportInGroupGet',
          'reportRebindPost',
          'reportRebindInGroupPost',
          'reportTakeOverInGroupPost',
          'reportUpdateDatasourcesPost',
          'reportUpdateDatasourcesInGroupPost',
          'reportUpdateContentPost',
          'reportUpdateContentInGroupPost',
          'scorecardGetByReportIdGet'
        ] } }
			},
			{
				displayName: 'Page Name',
				name: 'pageName',
				type: 'string',
				default: '',
        description: 'The name of the page',
        displayOptions:{ show:{ operation:[
          'reportPageGet',
          'reportPageInGroupGet'
        ] } }
			},
			{
				displayName: 'Scan ID',
				name: 'scanId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the scan',
        displayOptions:{ show:{ operation:[
					'adminScanResultGet',
					'adminScanStatusGet'
        ] } }
			},
			{
				displayName: 'Scorecard ID',
				name: 'scorecardId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the scorecard',
        displayOptions:{ show:{ operation:[
					'goalAddPost',
					'goalByIdDelete',
					'goalCurrentValueConnectionDelete',
					'goalTargetValueConnectionDelete',
					'goalByIdGet',
					'goalsGet',
					'goalRefreshHistoryGet',
					'goalRefreshCurrentValuePost',
					'goalRefreshTargetValuePost',
					'goalUpdateByIdPatch',
          'goalNoteAddPost',
          'goalNoteByIdDelete',
          'goalNoteByIdPatch',
          'goalValueCreatePost',
          'goalValueByIdDelete',
          'goalValueGet',
          'goalValueByIdGet',
          'goalValueByIdPatch',
          'goalsStatusRuleCreateOrUpdatePost',
          'goalsStatusRuleDelete',
          'goalsStatusRuleGet',
          'scorecardDeleteByIdDelete',
          'scorecardGetByIdGet',
          'scorecardMoveGoalsPost',
          'scorecardUpdateByIdPatch'
        ] } }
			},
			{
				displayName: 'Stage Order',
				name: 'stageOrder',
        type: 'options',
        default: '0',
        description: 'The deployment pipeline stage orde',
        options: [
          { name: 'Development', value: '0'},
          { name: 'Production', value: '2'},
          { name: 'Test', value: '1'}
        ],
        displayOptions:{ show:{ operation:[
          'pipelineAssignWorkspacePost',
          'pipelineStageArtifactsGet',
          'pipelineUnassignWorkspacePost'
        ] } }
			},
			{
				displayName: 'Table Name',
				name: 'tableName',
				type: 'string',
				default: '',
        description: 'The name of the table',
        displayOptions:{ show:{ operation:[
          'pushDatasetAddRowsPost',
          'pushDatasetAddRowsInGroupPost',
          'pushDatasetDeleteRowsDelete',
          'pushDatasetDeleteRowsInGroupDelete',
          'pushDatasetTablePut',
          'pushDatasetTableInGroupPut'
        ] } }
			},
			{
				displayName: 'Tenant Key ID',
				name: 'tenantKeyId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the tenant key',
        displayOptions:{ show:{ operation:[
          'adminRotatePowerBiEncryptionKeyPost'
        ] } }
			},
			{
				displayName: 'Tile ID',
				name: 'tileId',
        type: 'string',
        default: '',
        description: 'The unique identifier of the tile',
        displayOptions:{ show:{ operation:[
					'appTileGet',
					'dashboardCloneTilePost',
					'dashboardCloneTileInGroupPost',
					'dashboardTileGet',
					'dashboardTileInGroupGet',
          'embedTokenTilesGenerateTokenInGroupPost'
        ] } }
			},
			{
				displayName: 'Timestamp',
				name: 'timestamp',
				type: 'string',
				default: '',
        description: 'The timestamp for the value of the goal',
        displayOptions:{ show:{ operation:[
          'goalNoteAddPost',
          'goalNoteByIdDelete',
          'goalNoteByIdPatch',
          'goalValueByIdDelete',
          'goalValueByIdGet',
          'goalValueByIdPatch'
        ] } }
			},
			{
				displayName: 'Transaction ID',
				name: 'transactionId',
        type: 'string',
        default: '',
        description: 'The unique identifier of the transaction',
        displayOptions:{ show:{ operation:[
          'dataflowCancelTransactionPost'
        ] } }
			},
			{
				displayName: 'User',
				name: 'user',
				type: 'string',
				default: '',
        description: 'The email address of the user or object ID of the service principal',
        displayOptions:{ show:{ operation:[
					'adminUserAsAdminInGroupDelete',
          'groupUserInGroupDelete'
        ] } }
			},
			{
				displayName: 'User ID',
				name: 'userId',
				type: 'string',
				default: '',
        description: 'The unique identifier of the user',
        displayOptions:{ show:{ operation:[
					'adminUserArtifactAccessAsAdminGet',
					'adminUserSubscriptionsAsAdminGet'
        ] } }
			},
			{
				displayName: 'Workload Name',
				name: 'workloadName',
				type: 'string',
				default: '',
        description: 'The name of the workload',
        displayOptions:{ show:{ operation:[
          'capacityChangeWorkloadStatePatch',
					'capacityWorkloadGet'
        ] } }
			},
      {
        displayName: 'Query Parameters',
        name: 'queryParameters',
        type: 'collection',
        placeholder: 'Add Query Parameters',
        default:{},
        options:[
          {
            displayName: 'Continuation Token',
            name: 'continuationToken',
            description: 'Token required to get the next chunk of the result set',
            type: 'string',
						typeOptions: { password: true },
            default: ''
          },
          {
            displayName: 'Dataset Display Name',
            name: 'datasetDisplayName',
            description: 'The display name of the dataset, should include file extension',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Dataset Expressions',
            name: 'datasetExpressions',
            description: 'Whether to return dataset expressions (DAX and Mashup queries)',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Dataset Schema',
            name: 'datasetSchema',
            description: 'Whether to return dataset schema (tables, columns and measures)',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Datasource Details',
            name: 'datasourceDetails',
            description: 'Whether to return data source details',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Download Type',
            name: 'downloadType',
            description: 'The type of download (valid values are LiveConnect and IncludeModel)',
            type: 'options',
            options: [
              { name: 'IncludeModel', value: 'IncludeModel'},
              { name: 'LiveConnect', value: 'LiveConnect'}
            ],
            default: 'IncludeModel'
          },
          {
            displayName: 'End Date Time',
            name: 'endDateTime',
            description: 'End date and time of the window for audit event results (must be in ISO 8601 compliant UTC format)',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Expand',
            name: '$expand',
            description: 'Accepts a comma-separated list of data types, which will be expanded inline in the response (supports goals, goalValues, aggregations, and notes)',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Filter',
            name: '$filter',
            description: 'Returns a subset of a results based on Odata filter query parameter condition',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Get Artifact Users',
            name: 'getArtifactUsers',
            description: 'Whether to return user details for a power bi item (such as a report or a dashboard)',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Lineage',
            name: 'lineage',
            description: 'Whether to return lineage info (upstream dataflows, tiles, data source IDs)',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Name Conflict',
            name: 'nameConflict',
            description: 'Specifies what to do if a dataset with the same name already exists',
            type: 'string',
            default: 'Ignore'
          },
          {
            displayName: 'Override Model Label',
            name: 'overrideModelLabel',
            description: 'Whether to override the existing label on a model when republishing a Power BI .pbix file',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Override Report Label',
            name: 'overrideReportLabel',
            description: 'Whether to override the existing report label when republishing a Power BI .pbix file',
            type: 'boolean',
            default: true
          },
          {
            displayName: 'Profile ID',
            name: 'profileId',
            description: 'The service principal profile ID',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Select',
            name: '$select',
            description: 'Allows the clients to select specific properties from the server',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Skip',
            name: '$skip',
            description: 'Skips the first n results',
            type: 'number',
            default: 1
          },
          {
            displayName: 'Skip Report',
            name: 'skipReport',
            description: 'Whether to skip report import',
            type: 'boolean',
            default: false
          },
          {
            displayName: 'Start Date Time',
            name: 'startDateTime',
            description: 'Start date and time of the window for audit event results (must be in ISO 8601 compliant UTC format)',
            type: 'string',
            default: ''
          },
          {
            displayName: 'Subfolder Object ID',
            name: 'subfolderObjectId',
            description: 'The subfolder ID to import the file to subfolder',
            type: 'number',
            default: ''
          },
          {
            displayName: 'Top',
            name: '$top',
            description: 'Returns only the first n results',
            type: 'number',
            default: 1
          },
          {
            displayName: 'Workspace V2',
            name: 'workspaceV2',
            description: 'Whether to create a workspace',
            type: 'boolean',
            default: true
          }
        ]
      },
      {
        displayName: 'Request Body',
        name: 'requestBody',
        type: 'json',
	      default: '{}',
        displayOptions:{ show:{ operation:[
					'adminAddPowerBiEncryptionKeyPost',
					'adminAddUserAsAdminInGroupPost',
					'adminAssignWorkspacesToCapacityPost',
					'adminRemoveLabelsAsAdminPost',
					'adminRestoreDeletedGroupAsAdminPost',
					'adminRotatePowerBiEncryptionKeyPost',
					'adminSetLabelsAsAdminPost',
					'adminUnassignWorkspacesFromCapacityPost',
					'adminUpdateCapacityAsAdminPatch',
					'adminUpdateGroupAsAdminPatch',
					'adminUpdateUserAsAdminInPipelinePost',
					'adminWorkspaceInfoPost',
					'capacityAssignMyWorkspacePost',
					'capacityAssignWorkspacePost',
					'capacityChangeWorkloadStatePatch',
					'dashboardAddPost',
					'dashboardAddInGroupPost',
					'dashboardCloneTilePost',
					'dashboardCloneTileInGroupPost',
					'dataflowCancelTransactionPost',
					'dataflowRefreshPost',
					'dataflowUpdatePatch',
					'dataflowUpdateRefreshSchedulePatch',
					'dataflowStorageAccountAssignWorkspacePost',
					'datasetBindToGatewayPost',
					'datasetBindToGatewayInGroupPost',
					'datasetExecuteQueriesPost',
					'datasetExecuteQueriesInGroupPost',
					'datasetGrantUserPost',
					'datasetGrantUserInGroupPost',
					'datasetRefreshDatasetPost',
					'datasetRefreshDatasetInGroupPost',
					'datasetSetAllDatasetConnectionsPost',
					'datasetSetAllDatasetConnectionsInGroupPost',
					'datasetTakeOverInGroupPost',
					'datasetTriggerQueryScaleOutSyncPost',
					'datasetTriggerQueryScaleOutSyncInGroupPost',
					'datasetUpdateDatasetPatch',
					'datasetUpdateDatasetInGroupPatch',
					'datasetUpdateDatasetUserPut',
					'datasetUpdateDatasetUserInGroupPut',
					'datasetUpdateDatasourcesPost',
					'datasetUpdateDatasourcesInGroupPost',
					'datasetUpdateDirectQueryRefreshSchedulePatch',
					'datasetUpdateDirectQueryRefreshScheduleInGroupPatch',
					'datasetUpdateParametersPost',
					'datasetUpdateParametersInGroupPost',
					'datasetUpdateRefreshSchedulePatch',
					'datasetUpdateRefreshScheduleInGroupPatch',
					'embedTokenDashboardsGenerateTokenInGroupPost',
					'embedTokenDatasetsGenerateTokenInGroupPost',
					'embedTokenGenerateTokenPost',
					'embedTokenReportsGenerateTokenForCreateInGroupPost',
					'embedTokenReportsGenerateTokenInGroupPost',
					'embedTokenTilesGenerateTokenInGroupPost',
					'gatewayAddDatasourceUserPost',
					'gatewayCreateDatasourcePost',
					'gatewayUpdateDatasourcePatch',
					'goalAddPost',
					'goalRefreshCurrentValuePost',
					'goalRefreshTargetValuePost',
					'goalUpdateByIdPatch',
					'goalNoteAddPost',
          'goalNoteByIdPatch',
          'goalValueCreatePost',
					'goalValueByIdPatch',
          'goalsStatusRuleCreateOrUpdatePost',
          'groupAddUserPost',
          'groupCreatePost',
          'groupUpdatePatch',
          'groupUpdateUserPut',
          'importCreatePost',
          'importCreateInGroupPost',
					'importCreateTemporaryUploadLocationPost',
					'importCreateTemporaryUploadLocationInGroupPost',
          'pipelineAssignWorkspacePost',
          'pipelineCreatePost',
          'pipelineDeployAllPost',
          'pipelineSelectiveDeployPost',
          'pipelineUnassignWorkspacePost',
          'pipelineUpdatePatch',
					'pipelineUserUpdatePost',
          'profileCreatePost',
					'profilePut',
          'pushDatasetAddRowsPost',
          'pushDatasetAddRowsInGroupPost',
          'pushDatasetCreateDatasetPost',
          'pushDatasetCreateDatasetInGroupPost',
          'pushDatasetTablePut',
          'reportBindToGatewayPost',
          'reportBindToGatewayInGroupPost',
          'reportClonePost',
          'reportCloneInGroupPost',
          'reportExportToFilePost',
          'reportExportToFileInGroupPost',
          'reportRebindPost',
					'reportRebindInGroupPost',
					'reportTakeOverInGroupPost',
          'reportUpdateDatasourcesPost',
          'reportUpdateDatasourcesInGroupPost',
          'reportUpdateContentPost',
          'reportUpdateContentInGroupPost',
          'scorecardCreatePost',
          'scorecardMoveGoalsPost',
          'scorecardUpdateByIdPatch',
          'templateAppCreateInstallTicketPost',
          'userRefreshUserPermissionsPost'
        ] } }
      }
		]
	};

	async execute(this: IExecuteFunctions) {
		const items = this.getInputData();
		const returnData = [];

		const credentials = await this.getCredentials('microsoftOAuth2Api');
    if (!credentials) { throw new ApplicationError('Missing Google Analytics API Credentials'); }

		const oauthTokenData = credentials.oauthTokenData as {
			refresh_token: string;
			[key: string]: unknown;
		};

		const accessToken = oauthTokenData.refresh_token;

		// Traitement des opérations
		for (let i = 0; i < items.length; i++) {
			try {

       	const operation = this.getNodeParameter('operation', i, '') as string;
        const resource = this.getNodeParameter('resource', i, '') as string;
        const appId = this.getNodeParameter('appId', i, '') as string
        const capacityId = this.getNodeParameter('capacityId', i, '') as string
        const dashboardId = this.getNodeParameter('dashboardId', i, '') as string
        const dataflowId = this.getNodeParameter('dataflowId', i, '') as string;
        const datasetId = this.getNodeParameter('datasetId', i, '') as string;
        const datasourceId = this.getNodeParameter('datasourceId', i, '') as string;
        const emailAdress = this.getNodeParameter('emailAdress', i, '') as string;
        const exportId = this.getNodeParameter('exportId', i, '') as string;
        const featureName = this.getNodeParameter('featureName', i, '') as string;
        const gatewayId = this.getNodeParameter('gatewayId', i, '') as string;
        const goalId = this.getNodeParameter('goalId', i, '') as string;
        const groupId = this.getNodeParameter('groupId', i, '') as string;
        const identifier = this.getNodeParameter('identifier', i, '') as string;
        const importId = this.getNodeParameter('importId', i, '') as string;
        const noteId = this.getNodeParameter('noteId', i, '') as string;
        const operationId = this.getNodeParameter('operationId', i, '') as string;
        const pageName = this.getNodeParameter('pageName', i, '') as string;
        const pipelineId = this.getNodeParameter('pipelineId', i, '') as string;
        const profileId = this.getNodeParameter('profileId', i, '') as string;
        const refreshId = this.getNodeParameter('refreshId', i, '') as string;
        const refreshableId = this.getNodeParameter('refreshableId', i, '') as string;
        const reportId = this.getNodeParameter('reportId', i, '') as string;
        const scanId = this.getNodeParameter('scanId', i, '') as string;
        const scorecardId = this.getNodeParameter('scorecardId', i, '') as string;
        const stageOrder = this.getNodeParameter('stageOrder', i, '') as string;
        const tableName = this.getNodeParameter('tableName', i, '') as string;
        const tenantKeyId = this.getNodeParameter('tenantKeyId', i, '') as string;
        const tileId = this.getNodeParameter('tileId', i, '') as string;
        const timestamp = this.getNodeParameter('timestamp', i, '') as string;
        const transactionId = this.getNodeParameter('transactionId', i, '') as string;
        const user = this.getNodeParameter('user', i, '') as string;
        const userId = this.getNodeParameter('userId', i, '') as string;
        const workloadName = this.getNodeParameter('workloadName', i, '') as string;
        const queryParameters = this.getNodeParameter('queryParameters', i, {}) as Record<string, string | number | boolean>;
        const requestBody = this.getNodeParameter('requestBody', i, '') as string;

        let url = 'https://api.powerbi.com/v1.0/myorg';

        const queryParams = new URLSearchParams();
        Object.entries(queryParameters).forEach(([key, value]) => {
          if (value !== '') queryParams.append(decodeURIComponent(key), String(value));
        });

        const queryString = queryParams.toString() ? `?${queryParams.toString()}` : '';

				switch (resource) {
          case 'admin':
						switch (operation) {
							case 'adminAddPowerBiEncryptionKeyPost':
							case 'adminPowerBiEncryptionKeysGet':
								url += `/admin/tenantKeys${queryString}`;
								break;
							case 'adminAddUserAsAdminInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/users${queryString}`;
								break;
							case 'adminAssignWorkspacesToCapacityPost':
								url += `/admin/capacities/AssignWorkspaces${queryString}`;
								break;
							case 'adminProfileAsAdminDelete':
								if (!profileId) { throw new ApplicationError('Profile ID is required'); }
								url += `/admin/profiles/${profileId}${queryString}`;
								break;
							case 'adminUserAsAdminInGroupDelete':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!user) { throw new ApplicationError('User is required'); }
								url += `/admin/groups/${groupId}/users/${user}${queryString}`;
								break;
							case 'adminUserAsAdminInPipelineDelete':
								if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
								if (!identifier) { throw new ApplicationError('Identifier is required'); }
								url += `/admin/pipelines/${pipelineId}/users/${identifier}${queryString}`;
								break;
							case 'adminExportDataflowAsAdminGet':
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/admin/dataflows/${dataflowId}/export${queryString}`;
								break;
							case 'adminActivityEventsGet':
								url += `/admin/activityevents${queryString}`;
								break;
							case 'adminAppUsersAsAdminGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								url += `/admin/apps/${appId}/users${queryString}`;
								break;
							case 'adminAppsAsAdminGet':
								url += `/admin/apps${queryString}`;
								break;
							case 'adminCapacitiesAsAdminGet':
								url += `/admin/capacities${queryString}`;
								break;
							case 'adminCapacityUsersAsAdminGet':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								url += `/admin/capacities/${capacityId}/users${queryString}`;
								break;
							case 'adminDashboardSubscriptionsAsAdminGet':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/admin/dashboards/${dashboardId}/subscriptions${queryString}`;
								break;
							case 'adminDashboardUsersAsAdminGet':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/admin/dashboards/${dashboardId}/users${queryString}`;
								break;
							case 'adminDashboardsAsAdminGet':
								url += `/admin/dashboards${queryString}`;
								break;
							case 'adminDashboardsInGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/dashboards${queryString}`;
								break;
							case 'adminDataflowDatasourcesAsAdminGet':
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/admin/dataflows/${dataflowId}/datasources${queryString}`;
								break;
							case 'adminDataflowUsersAsAdminGet':
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/admin/dataflows/${dataflowId}/users${queryString}`;
								break;
							case 'adminDataflowsAsAdminGet':
								url += `/admin/dataflows${queryString}`;
								break;
							case 'adminDataflowsInGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/dataflows${queryString}`;
								break;
							case 'adminDatasetToDataflowsLinksInGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/datasets/upstreamDataflows${queryString}`;
								break;
							case 'adminDatasetUsersAsAdminGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/admin/datasets/${datasetId}/users${queryString}`;
								break;
							case 'adminDatasetsAsAdminGet':
								url += `/admin/datasets${queryString}`;
								break;
							case 'adminDatasetsInGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/datasets${queryString}`;
								break;
							case 'adminDatasourcesAsAdminGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/admin/datasets/${datasetId}/datasources${queryString}`;
								break;
							case 'adminGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}${queryString}`;
								break;
							case 'adminGroupUsersAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/users${queryString}`;
								break;
							case 'adminGroupsAsAdminGet':
								url += `/admin/groups${queryString}`;
								break;
							case 'adminImportsAsAdminGet':
								url += `/admin/imports${queryString}`;
								break;
							case 'adminLinksSharedToWholeOrganizationGet':
								url += `/admin/widelySharedArtifacts/linksSharedToWholeOrganization${queryString}`;
								break;
							case 'adminModifiedWorkspacesGet':
								url += `/admin/workspaces/modified${queryString}`;
								break;
							case 'adminPipelineUsersAsAdminGet':
								if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
								url += `/admin/pipelines/${pipelineId}/users${queryString}`;
								break;
							case 'adminPipelinesAsAdminGet':
								url += `/admin/pipelines${queryString}`;
								break;
							case 'adminProfilesAsAdminGet':
								url += `/admin/profiles${queryString}`;
								break;
							case 'adminPublishedToWebGet':
								url += `/admin/widelySharedArtifacts/publishedToWeb${queryString}`;
								break;
							case 'adminRefreshableForCapacityGet':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								if (!refreshableId) { throw new ApplicationError('Refreshable ID is required'); }
								url += `/admin/capacities/${capacityId}/refreshables/${refreshableId}${queryString}`;
								break;
							case 'adminRefreshablesGet':
								url += `/admin/capacities/refreshables${queryString}`;
								break;
							case 'adminRefreshablesForCapacityGet':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								url += `/admin/capacities/${capacityId}/refreshables${queryString}`;
								break;
							case 'adminReportSubscriptionsAsAdminGet':
								if (!reportId) { throw new ApplicationError('Report ID is required'); }
								url += `/admin/reports/${reportId}/subscriptions${queryString}`;
								break;
							case 'adminReportUsersAsAdminGet':
								if (!reportId) { throw new ApplicationError('Report ID is required'); }
								url += `/admin/reports/${reportId}/users${queryString}`;
								break;
							case 'adminReportsAsAdminGet':
								url += `/admin/reports${queryString}`;
								break;
							case 'adminReportsInGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/reports${queryString}`;
								break;
							case 'adminScanResultGet':
								if (!scanId) { throw new ApplicationError('Scan ID is required'); }
								url += `/admin/workspaces/scanResult/${scanId}${queryString}`;
								break;
							case 'adminScanStatusGet':
								if (!scanId) { throw new ApplicationError('Scan ID is required'); }
								url += `/admin/workspaces/scanStatus/${scanId}${queryString}`;
								break;
							case 'adminTilesAsAdminGet':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/admin/dashboards/${dashboardId}/tiles${queryString}`;
								break;
							case 'adminUnusedArtifactsAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/unused${queryString}`;
								break;
							case 'adminUpstreamDataflowsInGroupAsAdminGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/admin/groups/${groupId}/dataflows/${dataflowId}/upstreamDataflows${queryString}`;
								break;
							case 'adminUserArtifactAccessAsAdminGet':
								if (!userId) { throw new ApplicationError('User ID is required'); }
								url += `/admin/users/${userId}/artifactAccess${queryString}`;
								break;
							case 'adminUserSubscriptionsAsAdminGet':
								if (!userId) { throw new ApplicationError('User ID is required'); }
								url += `/admin/users/${userId}/subscriptions${queryString}`;
								break;
							case 'adminWorkspaceInfoPost':
								url += `/admin/workspaces/getInfo${queryString}`;
								break;
							case 'adminRemoveLabelsAsAdminPost':
								url += `/admin/informationprotection/removeLabels${queryString}`;
								break;
							case 'adminRestoreDeletedGroupAsAdminPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}/restore${queryString}`;
								break;
							case 'adminRotatePowerBiEncryptionKeyPost':
								if (!tenantKeyId) { throw new ApplicationError('Tenant Key ID is required'); }
								url += `/admin/tenantKeys/${tenantKeyId}/Default.Rotate${queryString}`;
								break;
							case 'adminSetLabelsAsAdminPost':
								url += `/admin/informationprotection/setLabels${queryString}`;
								break;
							case 'adminUnassignWorkspacesFromCapacityPost':
								url += `/admin/capacities/UnassignWorkspaces${queryString}`;
								break;
							case 'adminUpdateCapacityAsAdminPatch':
								if (!capacityId) { throw new ApplicationError('Capacity Key ID is required'); }
								url += `/admin/capacities/${capacityId}${queryString}`;
								break;
							case 'adminUpdateGroupAsAdminPatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/admin/groups/${groupId}${queryString}`;
								break;
							case 'adminUpdateUserAsAdminInPipelinePost':
								if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
								url += `/admin/pipelines/${pipelineId}/users${queryString}`;
								break;
						}
						break;
					case 'app':
						switch (operation) {
							case 'appGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								url += `/apps/${appId}${queryString}`;
								break;
							case 'appsGet':
								url += `/apps${queryString}`;
								break;
							case 'appDashboardsGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								url += `/apps/${appId}/dashboards${queryString}`;
								break;
							case 'appDashboardGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/apps/${appId}/dashboards/${dashboardId}${queryString}`;
								break;
							case 'appReportGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								if (!reportId) { throw new ApplicationError('Report ID is required'); }
								url += `/apps/${appId}/reports/${reportId}${queryString}`;
								break;
							case 'appReportsGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								url += `/apps/${appId}/reports${queryString}`;
								break;
							case 'appTileGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								if (!tileId) { throw new ApplicationError('Tile ID is required'); }
								url += `/apps/${appId}/dashboards/${dashboardId}/tiles/${tileId}${queryString}`;
								break;
							case 'appTilesGet':
								if (!appId) { throw new ApplicationError('App ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/apps/${appId}/dashboards/${dashboardId}/tiles${queryString}`;
								break;
						}
						break;
					case 'availableFeature':
						switch (operation) {
							case 'availableFeatureByNameGet':
								if (!featureName) { throw new ApplicationError('Feature Name is required'); }
								url += `/availableFeatures(featureName='${featureName}')${queryString}`;
								break;
							case 'availableFeaturesGet':
								url += `/availableFeatures${queryString}`;
								break;
						}
						break;
					case 'capacity':
						switch (operation) {
							case 'capacityAssignMyWorkspacePost':
								url += `/AssignToCapacity${queryString}`;
								break;
							case 'capacityAssignWorkspacePost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/AssignToCapacity${queryString}`;
								break;
							case 'capacitiesGet':
								url += `/capacities${queryString}`;
								break;
							case 'capacityAssignmentStatusGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/CapacityAssignmentStatus${queryString}`;
								break;
							case 'capacityMyWorkspaceAssignmentStatusGet':
								url += `/CapacityAssignmentStatus${queryString}`;
								break;
							case 'capacityRefreshableForCapacityGet':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								if (!refreshableId) { throw new ApplicationError('Refreshable ID is required'); }
								url += `/capacities/${capacityId}/refreshables/${refreshableId}${queryString}`;
								break;
							case 'capacityRefreshablesGet':
								url += `/capacities/refreshables${queryString}`;
								break;
							case 'capacityRefreshablesForCapacityGet':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								url += `/capacities/${capacityId}/refreshables${queryString}`;
								break;
							case 'capacityWorkloadGet':
							case 'capacityChangeWorkloadStatePatch':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								if (!workloadName) { throw new ApplicationError('Workload Name is required'); }
								url += `/capacities/${capacityId}/Workloads/${workloadName}${queryString}`;
								break;
							case 'capacityWorkloadsGet':
								if (!capacityId) { throw new ApplicationError('Capacity ID is required'); }
								url += `/capacities/${capacityId}/Workloads${queryString}`;
								break;
						}
						break;
					case 'dashboard':
						switch (operation) {
							case 'dashboardAddPost':
							case 'dashboardsGet':
								url += `/dashboards${queryString}`;
								break;
							case 'dashboardAddInGroupPost':
							case 'dashboardsInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/dashboards${queryString}`;
								break;
							case 'dashboardCloneTilePost':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								if (!tileId) { throw new ApplicationError('Tile ID is required'); }
								url += `/dashboards/${dashboardId}/tiles/${tileId}/Clone${queryString}`;
								break;
							case 'dashboardCloneTileInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								if (!tileId) { throw new ApplicationError('Tile ID is required'); }
								url += `/groups/${groupId}/dashboards/${dashboardId}/tiles/${tileId}/Clone${queryString}`;
								break;
							case 'dashboardDelete':
							case 'dashboardGet':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/dashboards/${dashboardId}${queryString}`;
								break;
							case 'dashboardInGroupDelete':
							case 'dashboardInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/groups/${groupId}/dashboards/${dashboardId}${queryString}`;
								break;
							case 'dashboardTileGet':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								if (!tileId) { throw new ApplicationError('Tile ID is required'); }
								url += `/dashboards/${dashboardId}/tiles/${tileId}${queryString}`;
								break;
							case 'dashboardTileInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								if (!tileId) { throw new ApplicationError('Tile ID is required'); }
								url += `/groups/${groupId}/dashboards/${dashboardId}/tiles/${tileId}${queryString}`;
								break;
							case 'dashboardTilesGet':
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/dashboards/${dashboardId}/tiles${queryString}`;
								break;
							case 'dashboardTilesInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/groups/${groupId}/dashboards/${dashboardId}/tiles${queryString}`;
								break;
						}
						break;
					case 'dataflow':
						switch (operation) {
							case 'dataflowCancelTransactionPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!transactionId) { throw new ApplicationError('Transaction ID is required'); }
								url += `/groups/${groupId}/dataflows/transactions/${transactionId}/cancel${queryString}`;
								break;
							case 'dataflowDelete':
							case 'dataflowGet':
							case 'dataflowUpdatePatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/groups/${groupId}/dataflows/${dataflowId}${queryString}`;
								break;
							case 'dataflowDataSourcesGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/groups/${groupId}/dataflows/${dataflowId}/datasources${queryString}`;
								break;
							case 'dataflowTransactionsGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/groups/${groupId}/dataflows/${dataflowId}/transactions${queryString}`;
								break;
							case 'dataflowsGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/dataflows${queryString}`;
								break;
							case 'dataflowUpstreamInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/groups/${groupId}/dataflows/${dataflowId}/upstreamDataflows${queryString}`;
								break;
							case 'dataflowRefreshPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/groups/${groupId}/dataflows/${dataflowId}/refreshes${queryString}`;
								break;
							case 'dataflowUpdateRefreshSchedulePatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dataflowId) { throw new ApplicationError('Dataflow ID is required'); }
								url += `/groups/${groupId}/dataflows/${dataflowId}/refreshSchedule${queryString}`;
								break;
						}
						break;
					case 'dataflowStorageAccount':
						switch (operation) {
							case 'dataflowStorageAccountAssignWorkspacePost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/AssignToDataflowStorage${queryString}`;
								break;
							case 'dataflowStorageAccountsGet':
								url += `/dataflowStorageAccounts${queryString}`;
								break;
						}
						break;
					case 'dataset':
						switch (operation) {
							case 'datasetBindToGatewayPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/Default.BindToGateway${queryString}`;
								break;
							case 'datasetBindToGatewayInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.BindToGateway${queryString}`;
								break;
							case 'datasetCancelRefreshDelete':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								if (!refreshId) { throw new ApplicationError('Refresh ID is required'); }
								url += `/datasets/${datasetId}/refreshes/${refreshId}${queryString}`;
								break;
							case 'datasetCancelRefreshInGroupDelete':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								if (!refreshId) { throw new ApplicationError('Refresh ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/refreshes/${refreshId}${queryString}`;
								break;
							case 'datasetDelete':
							case 'datasetGet':
							case 'datasetUpdateDatasetPatch':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}${queryString}`;
								break;
							case 'datasetInGroupDelete':
							case 'datasetInGroupGet':
							case 'datasetUpdateDatasetInGroupPatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}${queryString}`;
								break;
							case 'datasetExecuteQueriesPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/executeQueries${queryString}`;
								break;
							case 'datasetExecuteQueriesInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/executeQueries${queryString}`;
								break;
							case 'datasetGetDatasetToDataflowsLinksInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/datasets/upstreamDataflows${queryString}`;
								break;
							case 'datasetUsersGet':
							case 'datasetGrantUserPost':
							case 'datasetUpdateDatasetUserPut':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/users${queryString}`;
								break;
							case 'datasetUsersInGroupGet':
							case 'datasetGrantUserInGroupPost':
							case 'datasetUpdateDatasetUserInGroupPut':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/users${queryString}`;
								break;
							case 'datasetsGet':
								url += `/datasets${queryString}`;
								break;
							case 'datasetsInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/datasets${queryString}`;
								break;
							case 'datasetDatasourcesGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/datasources${queryString}`;
								break;
							case 'datasetDatasourcesInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/datasources${queryString}`;
								break;
							case 'datasetDirectQueryRefreshScheduleGet':
							case 'datasetUpdateDirectQueryRefreshSchedulePatch':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/directQueryRefreshSchedule${queryString}`;
								break;
							case 'datasetDirectQueryRefreshScheduleInGroupGet':
							case 'datasetUpdateDirectQueryRefreshScheduleInGroupPatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/directQueryRefreshSchedule${queryString}`;
								break;
							case 'datasetGatewayDatasourcesGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/Default.GetBoundGatewayDatasources${queryString}`;
								break;
							case 'datasetGatewayDatasourcesInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.GetBoundGatewayDatasources${queryString}`;
								break;
							case 'datasetDiscoverGatewaysGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/Default.DiscoverGateways${queryString}`;
								break;
							case 'datasetDiscoverGatewaysInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.DiscoverGateways${queryString}`;
								break;
							case 'datasetParametersGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/parameters${queryString}`;
								break;
							case 'datasetParametersInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/parameters${queryString}`;
								break;
							case 'datasetQueryScaleOutSyncStatusGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/queryScaleOut/syncStatus${queryString}`;
								break;
							case 'datasetQueryScaleOutSyncStatusInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/queryScaleOut/syncStatus${queryString}`;
								break;
							case 'datasetRefreshExecutionDetailsGet':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								if (!refreshId) { throw new ApplicationError('Refresh ID is required'); }
								url += `/datasets/${datasetId}/refreshes/${refreshId}${queryString}`;
								break;
							case 'datasetRefreshExecutionDetailsInGroupGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								if (!refreshId) { throw new ApplicationError('Refresh ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/refreshes/${refreshId}${queryString}`;
								break;
							case 'datasetRefreshHistoryGet':
							case 'datasetRefreshDatasetPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/refreshes${queryString}`;
								break;
							case 'datasetRefreshHistoryInGroupGet':
							case 'datasetRefreshDatasetInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/refreshes${queryString}`;
								break;
							case 'datasetRefreshScheduleGet':
							case 'datasetUpdateRefreshSchedulePatch':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/refreshSchedule${queryString}`;
								break;
							case 'datasetRefreshScheduleInGroupGet':
							case 'datasetUpdateRefreshScheduleInGroupPatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/refreshSchedule${queryString}`;
								break;
							case 'datasetSetAllDatasetConnectionsPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/Default.SetAllConnections${queryString}`;
								break;
							case 'datasetSetAllDatasetConnectionsInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.SetAllConnections${queryString}`;
								break;
							case 'datasetTakeOverInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.TakeOver${queryString}`;
								break;
							case 'datasetTriggerQueryScaleOutSyncPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/queryScaleOut/sync${queryString}`;
								break;
							case 'datasetTriggerQueryScaleOutSyncInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/queryScaleOut/sync${queryString}`;
								break;
							case 'datasetUpdateDatasourcesPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/Default.UpdateDatasources${queryString}`;
								break;
							case 'datasetUpdateDatasourcesInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.UpdateDatasources${queryString}`;
								break;
							case 'datasetUpdateParametersPost':
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/datasets/${datasetId}/Default.UpdateParameters${queryString}`;
								break;
							case 'datasetUpdateParametersInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/Default.UpdateParameters${queryString}`;
								break;
						}
						break;
					case 'embedToken':
						switch (operation) {
							case 'embedTokenDashboardsGenerateTokenInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								url += `/groups/${groupId}/dashboards/${dashboardId}/GenerateToken${queryString}`;
								break;
							case 'embedTokenGenerateTokenPost':
								url += `/GenerateToken${queryString}`;
								break;
							case 'embedTokenDatasetsGenerateTokenInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
								url += `/groups/${groupId}/datasets/${datasetId}/GenerateToken${queryString}`;
								break;
							case 'embedTokenReportsGenerateTokenForCreateInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								url += `/groups/${groupId}/reports/GenerateToken${queryString}`;
								break;
							case 'embedTokenReportsGenerateTokenInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!reportId) { throw new ApplicationError('Report ID is required'); }
								url += `/groups/${groupId}/reports/${reportId}/GenerateToken${queryString}`;
								break;
							case 'embedTokenTilesGenerateTokenInGroupPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!dashboardId) { throw new ApplicationError('Dashboard ID is required'); }
								if (!tileId) { throw new ApplicationError('Tile ID is required'); }
								url += `/groups/${groupId}/dashboards/${dashboardId}/tiles/${tileId}/GenerateToken${queryString}`;
								break;
						}
						break;
					case 'gateway':
						switch (operation) {
							case 'gatewayAddDatasourceUserPost':
							case 'gatewayDatasourceUsersGet':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								if (!datasourceId) { throw new ApplicationError('Datasource ID is required'); }
								url += `/gateways/${gatewayId}/datasources/${datasourceId}/users${queryString}`;
								break;
							case 'gatewayCreateDatasourcePost':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								url += `/gateways/${gatewayId}/datasources${queryString}`;
								break;
							case 'gatewayDatasourceDelete':
							case 'gatewayDatasourceGet':
							case 'gatewayUpdateDatasourcePatch':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								if (!datasourceId) { throw new ApplicationError('Datasource ID is required'); }
								url += `/gateways/${gatewayId}/datasources/${datasourceId}${queryString}`;
								break;
							case 'gatewayDatasourceUserDelete':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								if (!datasourceId) { throw new ApplicationError('Datasource ID is required'); }
								if (!emailAdress) { throw new ApplicationError('Email Adress is required'); }
								url += `/gateways/${gatewayId}/datasources/${datasourceId}/users/${emailAdress}${queryString}`;
								break;
							case 'gatewayDatasourceStatusGet':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								if (!datasourceId) { throw new ApplicationError('Datasource ID is required'); }
								url += `/gateways/${gatewayId}/datasources/${datasourceId}/status${queryString}`;
								break;
							case 'gatewayDatasourcesGet':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								url += `/gateways/${gatewayId}/datasources${queryString}`;
								break;
							case 'gatewayGet':
								if (!gatewayId) { throw new ApplicationError('Gateway ID is required'); }
								url += `/gateways/${gatewayId}${queryString}`;
								break;
							case 'gatewaysGet':
								url += `/gateways${queryString}`;
								break;
						}
						break;
					case 'goal':
						switch (operation) {
							case 'goalAddPost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals${queryString}`;
								break;
							case 'goalByIdDelete':
							case 'goalByIdGet':
							case 'goalUpdateByIdPatch':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								if (!goalId) { throw new ApplicationError('Goal ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})${queryString}`;
								break;
							case 'goalCurrentValueConnectionDelete':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								if (!goalId) { throw new ApplicationError('Goal ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/DeleteGoalCurrentValueConnection()${queryString}`;
								break;
							case 'goalTargetValueConnectionDelete':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								if (!goalId) { throw new ApplicationError('Goal ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/DeleteGoalTargetValueConnection()${queryString}`;
								break;
							case 'goalRefreshHistoryGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								if (!goalId) { throw new ApplicationError('Goal ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/GetRefreshHistory()${queryString}`;
								break;
							case 'goalsGet':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals${queryString}`;
								break;
							case 'goalRefreshCurrentValuePost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								if (!goalId) { throw new ApplicationError('Goal ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/RefreshGoalCurrentValue()${queryString}`;
								break;
							case 'goalRefreshTargetValuePost':
								if (!groupId) { throw new ApplicationError('Group ID is required'); }
								if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
								if (!goalId) { throw new ApplicationError('Goal ID is required'); }
								url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/RefreshGoalTargetValue()${queryString}`;
								break;
						}
						break;
          case 'goalNote':
            switch (operation) {
              case 'goalNoteAddPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                if (!goalId) { throw new ApplicationError('Goal ID is required'); }
                if (!timestamp) { throw new ApplicationError('Timestamp is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/goalValues(${timestamp})/notes${queryString}`;
                break;
              case 'goalNoteByIdDelete':
              case 'goalNoteByIdPatch':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                if (!goalId) { throw new ApplicationError('Goal ID is required'); }
                if (!timestamp) { throw new ApplicationError('Timestamp is required'); }
                if (!noteId) { throw new ApplicationError('Note ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/goalValues(${timestamp})/notes(${noteId})${queryString}`;
                break;
            }
            break;
          case 'goalValue':
            switch (operation) {
              case 'goalValueCreatePost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                if (!goalId) { throw new ApplicationError('Goal ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/goalValues${queryString}`;
                break;
              case 'goalValueByIdDelete':
              case 'goalValueByIdGet':
              case 'goalValueByIdPatch':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                if (!goalId) { throw new ApplicationError('Goal ID is required'); }
                if (!timestamp) { throw new ApplicationError('Timestamp is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/goalValues(${timestamp})${queryString}`;
                break;
              case 'goalValueGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                if (!goalId) { throw new ApplicationError('Goal ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/goalValues${queryString}`;
                break;
            }
            break;
          case 'goalsStatusRule':
            switch (operation) {
              case 'goalsStatusRuleCreateOrUpdatePost':
              case 'goalsStatusRuleDelete':
              case 'goalsStatusRuleGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                if (!goalId) { throw new ApplicationError('Goal ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/goals(${goalId})/statusRules${queryString}`;
                break;
            }
            break;
          case 'group':
            switch (operation) {
              case 'groupAddUserPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/users${queryString}`;
                break;
              case 'groupCreatePost':
              case 'groupsGet':
                url += `/groups${queryString}`;
                break;
              case 'groupDelete':
              case 'groupGet':
              case 'groupUpdatePatch':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}${queryString}`;
                break;
              case 'groupUsersGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/users${queryString}`;
                break;
              case 'groupUserInGroupDelete':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!user) { throw new ApplicationError('User is required'); }
                url += `/groups/${groupId}/users/${user}${queryString}`;
                break;
              case 'groupUpdateUserPut':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/users${queryString}`;
                break;
            }
            break;
          case 'import':
            switch (operation) {
              case 'importCreatePost':
                url += `/imports${queryString}`;
                break;
              case 'importCreateInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/imports${queryString}`;
                break;
              case 'importCreateTemporaryUploadLocationPost':
                url += `/imports/createTemporaryUploadLocation${queryString}`;
                break;
              case 'importCreateTemporaryUploadLocationInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/imports/createTemporaryUploadLocation${queryString}`;
                break;
              case 'importGet':
                if (!importId) { throw new ApplicationError('Import ID is required'); }
                url += `/imports/${importId}${queryString}`;
                break;
              case 'importInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!importId) { throw new ApplicationError('Import ID is required'); }
                url += `/groups/${groupId}/imports/${importId}${queryString}`;
                break;
              case 'importsGet':
                url += `/imports${queryString}`;
                break;
              case 'importsInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/imports${queryString}`;
                break;
            }
            break;
          case 'pipeline':
            switch (operation) {
              case 'pipelineAssignWorkspacePost':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                if (stageOrder === undefined) { throw new ApplicationError('Stage Order is required'); }
                url += `/pipelines/${pipelineId}/stages/${stageOrder}/assignWorkspace${queryString}`;
                break;
              case 'pipelineCreatePost':
              case 'pipelinesGet':
                url += `/pipelines${queryString}`;
                break;
              case 'pipelineDelete':
              case 'pipelineGet':
              case 'pipelineUpdatePatch':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}${queryString}`;
                break;
              case 'pipelineUserDelete':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                if (!identifier) { throw new ApplicationError('Identifier is required'); }
                url += `/pipelines/${pipelineId}/users/${identifier}${queryString}`;
                break;
              case 'pipelineUserUpdatePost':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}/users${queryString}`;
                break;
              case 'pipelineDeployAllPost':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}/deployAll${queryString}`;
                break;
              case 'pipelineSelectiveDeployPost':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}/deploy${queryString}`;
                break;
              case 'pipelineOperationGet':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                if (!operationId) { throw new ApplicationError('Operation ID is required'); }
                url += `/pipelines/${pipelineId}/operations/${operationId}${queryString}`;
                break;
              case 'pipelineOperationsGet':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}/operations${queryString}`;
                break;
              case 'pipelineStageArtifactsGet':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                if (stageOrder === undefined) { throw new ApplicationError('Stage Order is required'); }
                url += `/pipelines/${pipelineId}/stages/${stageOrder}/artifacts${queryString}`;
                break;
              case 'pipelineStagesGet':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}/stages${queryString}`;
                break;
              case 'pipelineUsersGet':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                url += `/pipelines/${pipelineId}/users${queryString}`;
                break;
              case 'pipelineUnassignWorkspacePost':
                if (!pipelineId) { throw new ApplicationError('Pipeline ID is required'); }
                if (stageOrder === undefined) { throw new ApplicationError('Stage Order is required'); }
                url += `/pipelines/${pipelineId}/stages/${stageOrder}/unassignWorkspace${queryString}`;
                break;
            }
            break;
          case 'profile':
            switch (operation) {
              case 'profileCreatePost':
              case 'profilesGet':
                url += `/profiles${queryString}`;
                break;
              case 'profileDelete':
              case 'profileGet':
              case 'profilePut':
                if (!profileId) { throw new ApplicationError('Profile ID is required'); }
                url += `/profiles/${profileId}${queryString}`;
                break;
            }
            break;
          case 'pushDataset':
            switch (operation) {
              case 'pushDatasetAddRowsPost':
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                if (!tableName) { throw new ApplicationError('Table Name is required'); }
                url += `/datasets/${datasetId}/tables/${tableName}/rows${queryString}`;
                break;
              case 'pushDatasetAddRowsInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                if (!tableName) { throw new ApplicationError('Table Name is required'); }
                url += `/groups/${groupId}/datasets/${datasetId}/tables/${tableName}/rows${queryString}`;
                break;
              case 'pushDatasetCreateDatasetPost':
                url += `/datasets${queryString}`;
                break;
              case 'pushDatasetCreateDatasetInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/datasets${queryString}`;
                break;
              case 'pushDatasetDeleteRowsDelete':
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                if (!tableName) { throw new ApplicationError('Table Name is required'); }
                url += `/datasets/${datasetId}/tables/${tableName}/rows${queryString}`;
                break;
              case 'pushDatasetDeleteRowsInGroupDelete':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                if (!tableName) { throw new ApplicationError('Table Name is required'); }
                url += `/groups/${groupId}/datasets/${datasetId}/tables/${tableName}/rows${queryString}`;
                break;
              case 'pushDatasetTablesGet':
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                url += `/datasets/${datasetId}/tables${queryString}`;
                break;
              case 'pushDatasetTablesInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                url += `/groups/${groupId}/datasets/${datasetId}/tables${queryString}`;
                break;
              case 'pushDatasetTablePut':
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                if (!tableName) { throw new ApplicationError('Table Name is required'); }
                url += `/datasets/${datasetId}/tables/${tableName}${queryString}`;
                break;
              case 'pushDatasetTableInGroupPut':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!datasetId) { throw new ApplicationError('Dataset ID is required'); }
                if (!tableName) { throw new ApplicationError('Table Name is required'); }
                url += `/groups/${groupId}/datasets/${datasetId}/tables/${tableName}${queryString}`;
                break;
            }
            break;
          case 'report':
            switch (operation) {
              case 'reportBindToGatewayPost':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/Default.BindToGateway${queryString}`;
                break;
              case 'reportBindToGatewayInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/Default.BindToGateway${queryString}`;
                break;
              case 'reportClonePost':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/Clone${queryString}`;
                break;
              case 'reportCloneInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/Clone${queryString}`;
                break;
              case 'reportDeleteDelete':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}${queryString}`;
                break;
              case 'reportDeleteInGroupDelete':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}${queryString}`;
                break;
              case 'reportExportGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/Export${queryString}`;
                break;
              case 'reportExportInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/Export${queryString}`;
                break;
              case 'reportExportToFilePost':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/ExportTo${queryString}`;
                break;
              case 'reportExportToFileInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/ExportTo${queryString}`;
                break;
              case 'reportDatasourcesGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/datasources${queryString}`;
                break;
              case 'reportDatasourcesInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/datasources${queryString}`;
                break;
              case 'reportExportToFileStatusGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                if (!exportId) { throw new ApplicationError('Export ID is required'); }
                url += `/reports/${reportId}/exports/${exportId}${queryString}`;
                break;
              case 'reportExportToFileStatusInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                if (!exportId) { throw new ApplicationError('Export ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/exports/${exportId}${queryString}`;
                break;
              case 'reportFileOfExportToFileGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                if (!exportId) { throw new ApplicationError('Export ID is required'); }
                url += `/reports/${reportId}/exports/${exportId}/file${queryString}`;
                break;
              case 'reportFileOfExportToFileInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                if (!exportId) { throw new ApplicationError('Export ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/exports/${exportId}/file${queryString}`;
                break;
              case 'reportPageGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                if (!pageName) { throw new ApplicationError('Page Name is required'); }
                url += `/reports/${reportId}/pages/${pageName}${queryString}`;
                break;
              case 'reportPageInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                if (!pageName) { throw new ApplicationError('Page Name is required'); }
                url += `/groups/${groupId}/reports/${reportId}/pages/${pageName}${queryString}`;
                break;
              case 'reportPagesGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/pages${queryString}`;
                break;
              case 'reportPagesInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/pages${queryString}`;
                break;
              case 'reportGet':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}${queryString}`;
                break;
              case 'reportInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}${queryString}`;
                break;
              case 'reportsGet':
                url += `/reports${queryString}`;
                break;
              case 'reportsInGroupGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/reports${queryString}`;
                break;
              case 'reportRebindPost':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/Rebind${queryString}`;
                break;
              case 'reportRebindInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/Rebind${queryString}`;
                break;
              case 'reportTakeOverInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/Default.TakeOver${queryString}`;
                break;
              case 'reportUpdateDatasourcesPost':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/Default.UpdateDatasources${queryString}`;
                break;
              case 'reportUpdateDatasourcesInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/Default.UpdateDatasources${queryString}`;
                break;
              case 'reportUpdateContentPost':
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/reports/${reportId}/UpdateReportContent${queryString}`;
                break;
              case 'reportUpdateContentInGroupPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/reports/${reportId}/UpdateReportContent${queryString}`;
                break;
            }
            break;
          case 'scorecard':
            switch (operation) {
              case 'scorecardCreatePost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/scorecards${queryString}`;
                break;
              case 'scorecardDeleteByIdDelete':
              case 'scorecardGetByIdGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})${queryString}`;
                break;
              case 'scorecardGetByReportIdGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!reportId) { throw new ApplicationError('Report ID is required'); }
                url += `/groups/${groupId}/scorecards/GetScorecardByReportId(reportId=${reportId})${queryString}`;
                break;
              case 'scorecardListGet':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                url += `/groups/${groupId}/scorecards${queryString}`;
                break;
              case 'scorecardMoveGoalsPost':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})/MoveGoals()${queryString}`;
                break;
              case 'scorecardUpdateByIdPatch':
                if (!groupId) { throw new ApplicationError('Group ID is required'); }
                if (!scorecardId) { throw new ApplicationError('Scorecard ID is required'); }
                url += `/groups/${groupId}/scorecards(${scorecardId})${queryString}`;
                break;
            }
            break;
          case 'templateApp':
            switch (operation) {
              case 'templateAppCreateInstallTicketPost':
                url += `/CreateTemplateAppInstallTicket${queryString}`;
                break;
            }
            break;
          case 'user':
            switch (operation) {
              case 'userRefreshUserPermissionsPost':
                url += `/RefreshUserPermissions${queryString}`;
                break;
            }
            break;
					default:
            throw new NodeOperationError(this.getNode(),`Unknown resource:${resource}`);
				}

        const httpMethod: 'DELETE' | 'GET' | 'PATCH' | 'POST' | 'PUT' =  operation.endsWith('Delete') ? 'DELETE' :
                                                                         operation.endsWith('Patch') ? 'PATCH' :
																																				 operation.endsWith('Put') ? 'PUT' :
																																				 operation.endsWith('Post') ? 'POST' : 'GET';

        let body;
        const headers = {
          'Content-Type': 'application/json',
					'Authorization': `Bearer ${accessToken}`
        };

        if (!operation.includes('Delete') && ['DELETE', 'PATCH', 'POST', 'PUT'].includes(httpMethod)) {
          body = JSON.parse(requestBody);
        }

        const requestConf = {
          method: httpMethod,
          url,
          headers,
          ...(body ? { body } : {}),
        };

        console.log('url : ' + url);
        console.log('requestConf : ' + JSON.stringify(requestConf));

				const responseData = await this.helpers.httpRequestWithAuthentication.call(this, 'microsoftOAuth2Api', requestConf);

        console.log('responseData : ' + responseData);

				if (typeof responseData === 'string') {
          const trimmed = responseData.trim();
          if (trimmed !== '') {
            try {
              returnData.push({ json: JSON.parse(trimmed) });
            } catch {
              returnData.push({ text: trimmed });
            }
          } else {
            returnData.push({ 'Status Code': '204 No Content' });
          }
        } else if (responseData) {
          returnData.push(responseData);
        } else {
          returnData.push({ 'Status Code': '204 No Content' });
        }

			} catch (error) {
        throw new NodeApiError(this.getNode(), {
          message: `Error calling Microsoft Power BI API: ${error.message}` ,
          description: error.stack || 'No stack trace available'
        });
      }
    }
    return [this.helpers.returnJsonArray(returnData)];
  }
}
