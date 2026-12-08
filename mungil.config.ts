export default {
  appUrl: 'http://localhost:8787',
  server: { host: '0.0.0.0', port: 8787 },
  static: { dir: './public', spa: true },
  database: { file: './data/mungil.db' },
  auth: {
    allowSignup: true,
  },
  tables: [
    {
      name: 'characters',
      fields: [
        { name: 'owner_id', type: 'text', required: true },
        { name: 'room_id', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'data', type: 'json' },
      ],
      rules: {
        list: 'true',
        view: 'true',
        create: 'true',
        update: 'true',
        delete: 'true',
      },
      indexes: ['owner_id', 'room_id'],
    },
    {
      name: 'spells',
      fields: [
        { name: 'room_id', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'status', type: 'text', default: 'pending' },
        { name: 'data', type: 'json' },
      ],
      rules: {
        list: 'true',
        view: 'true',
        create: 'true',
        update: 'true',
        delete: 'true',
      },
      indexes: ['room_id'],
    },
  ],
}
