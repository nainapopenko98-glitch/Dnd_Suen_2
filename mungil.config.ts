export default {
  appUrl: 'https://dndsuen2-production.up.railway.app', // <-- ВАШ URL RAILWAY
  server: { host: '0.0.0.0', port: 8787 },
  static: { dir: './public', spa: true },
  database: { file: './data/mungil.db' },
  storage: { local: { dir: './data/files' } },
  auth: { allowSignup: true },
  tables: [
    {
      name: 'rooms',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'code', type: 'text', required: true, unique: true },
        { name: 'owner_id', type: 'text', required: true },
        { name: 'is_sandbox', type: 'boolean', default: false }, // <--- Новое поле
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'auth.uid == owner_id', delete: 'auth.uid == owner_id' },
      indexes: ['code'],
    },
    {
      name: 'characters',
      fields: [
        { name: 'owner_id', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'data', type: 'json' },
        { name: 'avatar_file', type: 'file', maxBytes: 2000000, allowedTypes: ['image/'] },
        { name: 'fullbody_file', type: 'file', maxBytes: 5000000, allowedTypes: ['image/'] },
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['owner_id'],
    },
    {
      name: 'room_members',
      fields: [
        { name: 'room_code', type: 'text', required: true },
        { name: 'character_id', type: 'text' }, // <--- Убрали required
        { name: 'user_id', type: 'text', required: true },
        { name: 'role', type: 'text', default: 'player' },
        { name: 'status', type: 'text', default: 'pending' },
        { name: 'nickname', type: 'text' },
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['room_code', 'user_id'],
    },
    {
      name: 'spells',
      fields: [
        { name: 'room_code', type: 'text' },
        { name: 'name', type: 'text', required: true },
        { name: 'status', type: 'text', default: 'pending' },
        { name: 'data', type: 'json' },
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['room_code'],
    },
  ],
}
