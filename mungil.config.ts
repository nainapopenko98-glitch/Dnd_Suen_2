export default {
  appUrl: 'https://dndsuen2-production.up.railway.app',
  allowedOrigins: ['https://localhost', 'http://localhost', 'https://dndsuen2-production.up.railway.app'],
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
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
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
        // --- Друзья ---
    {
      name: 'friends',
      fields: [
        { name: 'user_id', type: 'text', required: true },      // Кто отправил заявку
        { name: 'friend_id', type: 'text', required: true },    // Кому отправили
        { name: 'status', type: 'text', default: 'pending' },   // pending, accepted, rejected
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['user_id', 'friend_id'],
    },
    // --- Личные сообщения ---
    {
      name: 'messages',
      fields: [
        { name: 'from_user_id', type: 'text', required: true }, // Кто отправил
        { name: 'to_user_id', type: 'text', required: true },   // Кому
        { name: 'text', type: 'text', required: true },         // Текст сообщения
        { name: 'read', type: 'boolean', default: false },      // Прочитано или нет
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['from_user_id', 'to_user_id'],
    },
        {
      name: 'bestiary',
      fields: [
        { name: 'room_code', type: 'text' }, // 'global' для админа, код комнаты для остальных
        { name: 'name', type: 'text', required: true },
        { name: 'status', type: 'text', default: 'pending' }, // pending или approved
        { name: 'data', type: 'json' }, // Сюда складываем CR, тип, статы, описание
      ],
      rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
      indexes: ['room_code'],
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
      {
  name: 'combats',
  fields: [
    { name: 'room_code', type: 'text', required: true },
    { name: 'order', type: 'json' }, // [{id, type: 'char'|'monster', name, init, hp, maxHp, conditions, avatar}]
    { name: 'current_turn', type: 'number', default: 0 },
    { name: 'active', type: 'boolean', default: true },
  ],
  rules: { list: 'true', view: 'true', create: 'true', update: 'true', delete: 'true' },
  indexes: ['room_code'],
},
    },
  ],
}
