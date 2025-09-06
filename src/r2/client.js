import { AwsClient } from 'aws4fetch';

export function createR2Client(env) {
  const aws = new AwsClient({
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    region: 'auto',
    service: 's3',
  });
  
  return {
    async getObject(key) {
      const signedRequest = await aws.sign(
        new Request(
          `https://${env.ACCOUNT_ID}.r2.cloudflarestorage.com/${env.BUCKET_NAME}/${key}`,
          { method: 'GET' }
        ),
        {
          aws: { signQuery: true, ttl: 3600 }
        }
      );
      
      return fetch(signedRequest);
    }
  };
}