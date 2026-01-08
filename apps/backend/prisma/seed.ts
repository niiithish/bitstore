import 'dotenv/config';
import { PrismaClient, Role } from '.prisma/client';
import { PrismaPg } from '@prisma/adapter-pg';
import * as bcrypt from 'bcrypt';

const adapter = new PrismaPg({
    connectionString: process.env.DATABASE_URL as string,
});
const prisma = new PrismaClient({ adapter });

async function main() {
    console.log('🌱 Seeding database...');

    // Create Manager user
    const managerPassword = await bcrypt.hash('manager123', 10);
    const manager = await prisma.user.upsert({
        where: { email: 'manager@slooze.com' },
        update: {},
        create: {
            email: 'manager@slooze.com',
            password: managerPassword,
            name: 'John Manager',
            role: Role.MANAGER,
        },
    });
    console.log('✅ Created Manager:', manager.email);

    // Create Store Keeper user
    const storeKeeperPassword = await bcrypt.hash('storekeeper123', 10);
    const storeKeeper = await prisma.user.upsert({
        where: { email: 'storekeeper@slooze.com' },
        update: {},
        create: {
            email: 'storekeeper@slooze.com',
            password: storeKeeperPassword,
            name: 'Jane Store Keeper',
            role: Role.STORE_KEEPER,
        },
    });
    console.log('✅ Created Store Keeper:', storeKeeper.email);

    // Create sample products
    const products = [
        {
            name: 'Organic Rice',
            description: 'Premium quality organic basmati rice',
            price: 45.99,
            quantity: 500,
            category: 'Grains',
            sku: 'GRN-001',
            imageUrl: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=400',
        },
        {
            name: 'Wheat Flour',
            description: 'Whole wheat flour for baking',
            price: 12.50,
            quantity: 1000,
            category: 'Grains',
            sku: 'GRN-002',
            imageUrl: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=400',
        },
        {
            name: 'Olive Oil',
            description: 'Extra virgin olive oil, cold pressed',
            price: 89.99,
            quantity: 200,
            category: 'Oils',
            sku: 'OIL-001',
            imageUrl: 'https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=400',
        },
        {
            name: 'Brown Sugar',
            description: 'Natural unrefined brown sugar',
            price: 8.99,
            quantity: 750,
            category: 'Sweeteners',
            sku: 'SWT-001',
            imageUrl: 'https://images.unsplash.com/photo-1623227413711-25ee48eb6896?w=400',
        },
        {
            name: 'Black Pepper',
            description: 'Whole black peppercorns',
            price: 15.99,
            quantity: 300,
            category: 'Spices',
            sku: 'SPC-001',
            imageUrl: 'https://images.unsplash.com/photo-1599909533402-14b09b934e04?w=400',
        },
        {
            name: 'Turmeric Powder',
            description: 'Organic turmeric powder',
            price: 12.99,
            quantity: 400,
            category: 'Spices',
            sku: 'SPC-002',
            imageUrl: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=400',
        },
        {
            name: 'Almonds',
            description: 'Raw California almonds',
            price: 24.99,
            quantity: 150,
            category: 'Nuts',
            sku: 'NUT-001',
            imageUrl: 'https://images.unsplash.com/photo-1508061253366-f7da158b6d46?w=400',
        },
        {
            name: 'Cashews',
            description: 'Premium roasted cashews',
            price: 32.99,
            quantity: 5, // Low stock
            category: 'Nuts',
            sku: 'NUT-002',
            imageUrl: 'https://images.unsplash.com/photo-1563292769-4e05b2d27276?w=400',
        },
        {
            name: 'Green Lentils',
            description: 'Organic green lentils',
            price: 6.99,
            quantity: 800,
            category: 'Pulses',
            sku: 'PLS-001',
            imageUrl: 'https://images.unsplash.com/photo-1585032226651-759b368d7246?w=400',
        },
        {
            name: 'Chickpeas',
            description: 'Dried chickpeas for cooking',
            price: 5.49,
            quantity: 3, // Low stock
            category: 'Pulses',
            sku: 'PLS-002',
            imageUrl: 'https://images.unsplash.com/photo-1515543904323-310a06946c34?w=400',
        },
    ];

    for (const product of products) {
        await prisma.product.upsert({
            where: { sku: product.sku },
            update: {},
            create: product,
        });
    }
    console.log(`✅ Created ${products.length} products`);

    console.log('🎉 Seeding completed!');
    console.log('\n📋 Test Credentials:');
    console.log('   Manager: manager@slooze.com / manager123');
    console.log('   Store Keeper: storekeeper@slooze.com / storekeeper123');
}

main()
    .catch((e) => {
        console.error('❌ Seeding failed:', e);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
