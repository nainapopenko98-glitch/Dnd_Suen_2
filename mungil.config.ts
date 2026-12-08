export default {
  appUrl: 'http://localhost:8787',
  server: { host: '0.0.0.0', port: 8787 },
  static: { dir: './public', spa: true },
  database: { file: './data/mungil.db' },
  storage: { local: { dir: './data/files' } },
  auth: { allowSignup: true },
  tables: [
    // --- Комнаты ---
    {
      name: 'rooms',
      fields: [
        { name: 'name', type: 'text', required: true },
        { name: 'code', type: 'text', required: true, unique: true },
        { name: 'owner_id', type: 'text', required: true }, // Тот, кто создал комнату
      ],
      rules: { list: 'true', view: 'true', create: 'auth.uid != null', update: 'auth.uid == owner_id', delete: 'auth.uid == owner_id' },
      indexes: ['code'],
    },
    // --- Персонажи (глобальные, не привязаны к комнате) ---
    {
      name: 'characters',
      fields: [
        { name: 'owner_id', type: 'text', required: true },
        { name: 'name', type: 'text', required: true },
        { name: 'data', type: 'json' },
        { name: 'avatar_file', type: 'file', maxBytes: 2000000, allowedTypes: ['image/'] },
        { name: 'fullbody_file', type: 'file', maxBytes: 5000000, allowedTypes: ['image/'] },
      ],
      rules: { list: 'true', view: 'true', create: 'auth.uid != null', update: 'true', delete: 'true' },
      indexes: ['owner_id'],
    },
    // --- Связь: персонаж в комнате (и его роль) ---
    {
      name: 'room_members',
      fields: [
        { name: 'room_code', type: 'text', required: true },
        { name: 'character_id', type: 'text', required: true },
        { name: 'user_id', type: 'text', required: true }, // Кто управляет этим персонажем в этой комнате
        { name: 'role', type: 'text', default: 'player' }, // 'dm' или 'player'
        { name: 'status', type: 'text', default: 'pending' }, // pending, approved
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['room_code', 'user_id'],
    },
    // --- Заклинания ---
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
