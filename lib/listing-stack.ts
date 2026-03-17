import * as cdk from 'aws-cdk-lib';
import { Construct } from 'constructs';
import * as dynamodb from 'aws-cdk-lib/aws-dynamodb';
import * as lambda from 'aws-cdk-lib/aws-lambda';
import * as apigateway from 'aws-cdk-lib/aws-apigateway';

export class ListingStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props?: cdk.StackProps) {
    super(scope, id, props);

    const listingsTable = new dynamodb.Table(this, 'ListingsTable', {
      partitionKey: { name: 'listingId', type: dynamodb.AttributeType.STRING },
      billingMode: dynamodb.BillingMode.PAY_PER_REQUEST,
      removalPolicy: cdk.RemovalPolicy.DESTROY
    });

    const searchHandler = new lambda.Function(this, 'SearchHand    const searchHandler = new lambda.Function(this, 'SearchHand    const searchHandler = new lambda.Function(this, 'SearchHand    const searchHandler = new lambda.Function(this, 'SearchHand    const searchHandler = new lambda.Function(this, 'Searcdler = new lambda.Function(this, 'SaveLeadHandler', {
      runtime: lambda.Runtime.NODEJS_20_X,
      handler: 'save-lead.handler',
      code: lambda.Code.fromAsset('src/handlers'),
      environment: {
        LISTINGS_TABLE: listingsTable.tableName
      }
    });

    listingsTable.grantReadData(searchHandler);
    listingsTable.grantReadWriteData(leadHandler);

    const api = new apigateway.RestApi(this, 'ListingApi');
    api.root.addResource('search').addMethod('GET', new apigateway.LambdaIntegration(searchHandler));
    api.root.addResource('lead').addMethod('POST', new apigateway.LambdaIntegration(leadHandler));
  }
}
