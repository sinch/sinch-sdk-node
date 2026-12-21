/**
 * The storage a recording or a transcript is delivered to. Exactly one property must be set, and its name selects the storage service.
 */
export interface RecordingDestination {
  /** @see RecordingAwsDestination */
  aws?: RecordingAwsDestination;
  /** @see RecordingGcpDestination */
  gcp?: RecordingGcpDestination;
  /** @see RecordingAzureDestination */
  azure?: RecordingAzureDestination;
  /** @see RecordingHttpsDestination */
  https?: RecordingHttpsDestination;
}

/**
 * Amazon S3 bucket.
 */
export interface RecordingAwsDestination {
  /** Location of the file in the bucket, in the form `s3://{bucketName}/{path}`. */
  url: string;
  /** @see RecordingAwsCredentials */
  credentials: RecordingAwsCredentials;
  /** AWS region code of the bucket. */
  region: string;
}

/**
 * Credentials authorizing access to the Amazon S3 bucket. `type` selects which of the other properties is set.
 */
export interface RecordingAwsCredentials {
  /** The type of the credentials. `ACCESS_KEY_PAIR`: access key ID and secret access key, set in `accessKeyPair`. */
  type: 'ACCESS_KEY_PAIR' | string;
  /** AWS access key pair of an IAM user that is allowed to upload objects to the bucket. */
  accessKeyPair: RecordingAccessKeyPair;
}

/**
 * Google Cloud Storage bucket.
 */
export interface RecordingGcpDestination {
  /** Location of the file in the bucket, in the form `gs://{bucketName}/{path}`. */
  url: string;
  /** @see RecordingGcpCredentials */
  credentials: RecordingGcpCredentials;
}

/**
 * Credentials authorizing access to the Google Cloud Storage bucket. `type` selects which of the other properties is set.
 */
export interface RecordingGcpCredentials {
  /** The type of the credentials. `ACCESS_KEY_PAIR`: HMAC access ID and secret, set in `accessKeyPair`. */
  type: 'ACCESS_KEY_PAIR' | string;
  /** Cloud Storage HMAC key of a service account that is allowed to create objects in the bucket. */
  accessKeyPair: RecordingAccessKeyPair;
}

/**
 * Azure Blob Storage container.
 */
export interface RecordingAzureDestination {
  /** Location of the file in the container, in the form `azure://{storageAccountName}/{containerName}/{path}`. */
  url: string;
  /** @see RecordingAzureCredentials */
  credentials: RecordingAzureCredentials;
}

/**
 * Credentials authorizing access to the Azure storage account. `type` selects which of the other properties is set.
 */
export interface RecordingAzureCredentials {
  /** The type of the credentials. `ACCOUNT_KEY`: storage account key, set in `accountKey`. */
  type: 'ACCOUNT_KEY' | string;
  /** @see RecordingAccountKey */
  accountKey: RecordingAccountKey;
}

/**
 * Pre-signed URL the file is uploaded to with an HTTP `PUT` request.
 */
export interface RecordingHttpsDestination {
  /** Pre-signed URL that accepts an HTTP `PUT` upload. It is used exactly as given, so no credentials are needed. */
  url: string;
}

/**
 * A pair of access key and secret key.
 */
export interface RecordingAccessKeyPair {
  /** Access key ID. */
  accessKey: string;
  /** Secret access key. */
  secretKey: string;
}

/**
 * Access key of the storage account named in the destination `url`. Shared access signature (SAS) tokens and connection strings are not supported.
 */
export interface RecordingAccountKey {
  /** Storage account key. */
  secretKey: string;
}
