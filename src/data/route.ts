// The path one field takes through the Truckstop stack, in order. Generic
// names only: no internal services, topics, or tables.
export const TRUCKSTOP_ROUTE = [
  'Salesforce',
  'database',
  'producer',
  'Kafka',
  'consumer',
  'database',
  'GraphQL',
  'Angular',
] as const;
