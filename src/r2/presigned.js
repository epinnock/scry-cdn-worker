import { AwsClient } from 'aws4fetch';

export function generatePresignedUrl(env, key, expiresIn = 3600) {
  const aws = new AwsClient({
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
    region: 'auto',
    service: 's3',
  });

  const url = `https://${env.ACCOUNT_ID}.r2.cloudflarestorage.com/${env.BUCKET_NAME}/${key}`;
  
  return aws.sign(url, {
    method: 'GET',
    aws: { signQuery: true, ttl: expiresIn }
  });
}