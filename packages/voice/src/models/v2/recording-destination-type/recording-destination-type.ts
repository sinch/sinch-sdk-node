/**
 * Select target service to receive recorded and transcribed files
 * @deprecated The API no longer accepts a string destination. Use {@link RecordingDestination} instead.
 * Will be removed in 2.0.
 */
export type RecordingDestinationType = 'AWS' | 'GCP' | 'AZURE' | string;
