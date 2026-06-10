import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { defaultDescription } from './resources/default';

export class AmazonawsResourcegroupstaggingapi implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'Amazonaws Resourcegroupstaggingapi',
		name: 'N8nDevAmazonawsResourcegroupstaggingapi',
		icon: { light: 'file:./amazonaws-resourcegroupstaggingapi.png', dark: 'file:./amazonaws-resourcegroupstaggingapi.dark.png' },
		group: ['input'],
		version: 1,
		subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
		description: 'Resource Groups Tagging API',
		defaults: { name: 'Amazonaws Resourcegroupstaggingapi' },
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [
			{
				name: 'N8nDevAmazonawsResourcegroupstaggingapiApi',
				required: true,
			},
		],
		requestDefaults: {
			baseURL: '={{\$credentials.url}}',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [
				{
					"name": "Default",
					"value": "Default",
					"description": ""
				}
			],
			"default": ""
		},
		...defaultDescription
		],
	};
}
