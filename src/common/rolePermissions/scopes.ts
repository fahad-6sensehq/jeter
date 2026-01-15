export const RolePermissions = [
    {
        name: 'Admin',
        permissions: [
            'admin.view',
            'admin.update',
            'admin.delete',
            'admin.create',
            'admin.me',

            'user.create',
            'user.view',
            'user.update',
            'user.delete',
            'user.me',

            'permission.create',
            'permission.view',
            'permission.update',
            'permission.delete',
        ],
    },
    {
        name: 'User',
        permissions: ['user.view', 'user.update', 'user.delete', 'user.me'],
    },
];
