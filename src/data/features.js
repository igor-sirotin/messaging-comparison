/**
 * What the apps are compared on.
 *
 * A `state` feature holds one of STATES, on its own or with a note: 'yes' or ['partial', 'why'].
 * A `text` feature holds a short answer for the table and the whole one: ['US', 'United States'].
 * One string is enough when there is nothing to add: 'Free'.
 * `rated: false` marks properties that describe a design and are neither good nor bad.
 */
export const STATES = {
  yes: { label: 'Yes', rating: 'good' },
  partial: { label: 'Partly', rating: 'fair' },
  planned: { label: 'Planned', rating: 'none' },
  no: { label: 'No', rating: 'poor' },
  unknown: { label: 'Unclear', rating: 'none' },
  na: { label: 'n/a', rating: 'none' },
}

/** These say little without an explanation, so the data has to give one. */
export const NEEDS_NOTE = ['partial', 'planned', 'unknown', 'na']

export const GROUPS = [
  {
    id: 'encryption',
    label: 'Encryption',
    features: [
      { id: 'e2ee', type: 'state', label: 'End-to-end by default', about: 'Every chat is end-to-end encrypted without turning anything on, so the servers cannot read it.' },
      { id: 'pfs', type: 'state', label: 'Forward secrecy', about: 'Keys are replaced and deleted, so a key stolen today does not open older messages.' },
      { id: 'pcs', type: 'state', label: 'Post-compromise security', about: 'After a key is stolen, new keys lock the attacker out again.' },
      { id: 'pq', type: 'state', label: 'Post-quantum', about: 'Messages recorded today stay closed to a future quantum computer.' },
      { id: 'audited', type: 'state', label: 'Independent audit', about: 'An outside firm or academic team has reviewed the app or its protocol and published the result.' },
      { id: 'protocol', type: 'text', label: 'Protocol' },
      { id: 'encryption', type: 'text', label: 'What is encrypted' },
    ],
  },
  {
    id: 'identity',
    label: 'Identity',
    features: [
      { id: 'noPhone', type: 'state', label: 'No phone number', about: 'You can sign up without a phone number.' },
      { id: 'anonymous', type: 'state', label: 'No personal details', about: 'You can sign up without a phone number, email address or anything else that points to you.' },
      { id: 'identifier', type: 'text', label: 'You are known by' },
      { id: 'metadata', type: 'text', label: 'Who can see the metadata' },
    ],
  },
  {
    id: 'control',
    label: 'Openness',
    features: [
      { id: 'openClient', type: 'state', label: 'Open-source app', about: 'The source code of the app is public.' },
      { id: 'openServer', type: 'state', label: 'Open-source server', about: 'The source code of the servers, relays or nodes is public.' },
      { id: 'selfHost', type: 'state', label: 'Self-hosting', about: 'You can run the server side yourself.' },
      { id: 'federated', type: 'state', rated: false, label: 'Federated', about: 'Servers run by different people exchange messages.' },
      { id: 'p2p', type: 'state', rated: false, label: 'Peer-to-peer', about: 'Messages go from device to device.' },
      { id: 'jurisdiction', type: 'text', label: 'Jurisdiction' },
      { id: 'funding', type: 'text', label: 'Owner and funding' },
    ],
  },
  {
    id: 'use',
    label: 'Everyday use',
    features: [
      { id: 'calls', type: 'state', label: 'Voice and video', about: 'Calls are built in.' },
      { id: 'multiDevice', type: 'state', label: 'Several devices', about: 'One account works on several devices at the same time.' },
      { id: 'offlineDelivery', type: 'state', label: 'Delivery while offline', about: 'A message arrives even if the two of you are never online at the same moment.' },
      { id: 'noInternet', type: 'state', label: 'Works without internet', about: 'Nearby devices can exchange messages over Bluetooth or a local network.' },
      { id: 'devices', type: 'text', label: 'Device limit' },
      { id: 'groupSize', type: 'text', label: 'Group size' },
      { id: 'platforms', type: 'text', label: 'Platforms' },
      { id: 'users', type: 'text', label: 'Users' },
      { id: 'price', type: 'text', label: 'Price' },
    ],
  },
  {
    id: 'network',
    label: 'Network',
    features: [
      { id: 'delivery', type: 'text', label: 'Where messages wait' },
      { id: 'bootstrap', type: 'text', label: 'How it finds the network' },
      { id: 'spam', type: 'text', label: 'Rate limits and spam' },
    ],
  },
]

export const FEATURES = GROUPS.flatMap(group => group.features)
export const STATE_FEATURES = FEATURES.filter(feature => feature.type === 'state')

/** 'Free' and ['Free', 'Free. Hosted servers are paid.'] both become { short, full }. */
export function readText(value) {
  const [short, full = short] = [value].flat()
  return { short, full }
}

/** 'yes' and ['partial', 'why'] both become { state, note, label, rating }. */
export function readState(app, feature) {
  const [state, note = ''] = [app[feature.id]].flat()
  const { label, rating } = STATES[state]
  return { state, note, label, rating: feature.rated === false ? 'none' : rating }
}
