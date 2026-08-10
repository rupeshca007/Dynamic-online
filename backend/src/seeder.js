const dotenv = require('dotenv');
const mongoose = require('mongoose');
const User = require('./models/User');
const Community = require('./models/Community');
const Blog = require('./models/Blog');
const Event = require('./models/Event');

dotenv.config();

const seedData = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/bangalore_explore');
    console.log('[Seeder] Connected to database.');

    // Clear existing
    await User.deleteMany();
    await Community.deleteMany();
    await Blog.deleteMany();
    await Event.deleteMany();

    console.log('[Seeder] Cleared old data.');

    // Create Admin and Regular Users
    const adminUser = await User.create({
      name: 'Admin Moderator',
      email: 'admin@bangaloreexplore.com',
      password: 'adminpassword123',
      role: 'admin',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      bio: 'Community Administrator & Curator for Bangalore Explore',
    });

    const demoUser = await User.create({
      name: 'Demo Explorer',
      email: 'demo@bangaloreexplore.com',
      password: 'demo123password',
      role: 'user',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=200&q=80',
      bio: 'Enthusiastic Bangalore resident passionate about books, tech, and photography.',
    });

    console.log('[Seeder] Created demo users.');

    // Create Communities
    const lalbaghReads = await Community.create({
      name: 'Lalbagh Reads',
      description: 'Reading community at Lalbagh, BLR 🌿 We meet every Sunday from 10am - 1pm 🌸 Get a book to read! 📖 Connect with readers under the lush greenery.',
      category: 'Books & Literature',
      bannerImage: 'https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&w=800&q=80',
      creator: adminUser._id,
      members: [adminUser._id, demoUser._id],
      socialLinks: {
        linktree: 'https://linktr.ee/lalbaghreads',
        instagram: 'https://instagram.com/lalbaghreads',
        facebook: 'https://facebook.com/lalbaghreads',
      },
      isFeatured: true,
    });

    const photoLovers = await Community.create({
      name: 'Photography Lovers',
      description: 'Connect with Bangalore\'s photography community, share your best clicks, join weekly photo walks across Cubbon Park, MG Road, and historic sites.',
      category: 'Photography',
      bannerImage: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
      creator: adminUser._id,
      members: [adminUser._id, demoUser._id],
      socialLinks: {
        instagram: 'https://instagram.com/blr_photo_lovers',
        facebook: 'https://facebook.com/groups/bangalorephotography',
        discord: 'https://discord.gg/photographycommunity',
      },
      isFeatured: true,
    });

    const bookClub = await Community.create({
      name: 'Bangalore Book Club',
      description: 'A vibrant place for book lovers across Bengaluru to discuss literature, share curated recommendations, and meet like-minded thinkers.',
      category: 'Books & Literature',
      bannerImage: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&w=800&q=80',
      creator: demoUser._id,
      members: [demoUser._id],
      socialLinks: {
        instagram: 'https://instagram.com/bangalore.bookclub',
        facebook: 'https://meetup.com/bangalore-book-club',
      },
      isFeatured: true,
    });

    const techHub = await Community.create({
      name: 'Tech Innovation Hub',
      description: 'A collaborative platform for Bengaluru founders, developers, product managers, and AI researchers to brainstorm and build together.',
      category: 'Tech & Startups',
      bannerImage: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
      creator: adminUser._id,
      members: [adminUser._id],
      socialLinks: {
        discord: 'https://discord.gg/techhubbangalore',
      },
    });

    // Update user joined communities
    demoUser.joinedCommunities = [lalbaghReads._id, photoLovers._id, bookClub._id];
    await demoUser.save();

    console.log('[Seeder] Created communities.');

    // Create Blogs
    await Blog.create({
      title: "Bangalore's Hidden Gems: Beyond the Tech Corridors",
      excerpt: 'Explore the lesser-known spots in Bangalore that offer unique cultural and historical experiences for residents and visitors alike.',
      content: `Bangalore is not just about its IT parks and bustling streets; it has rich hidden gems waiting to be discovered. 

From quaint cafes tucked away in the heritage lanes of Malleshwaram to century-old stepwells and serene botanical walkways, these places provide a unique glimpse into the city's living soul.

Whether you're exploring the quiet corners of Cubbon Park at sunrise or discovering artistic indie spaces in Indiranagar, taking time to explore Bengaluru's lesser known corridors is deeply rewarding.`,
      coverImage: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
      category: 'Culture & Gems',
      tags: ['Bangalore', 'Culture', 'Travel', 'Heritage'],
      author: adminUser._id,
      authorName: adminUser.name,
      community: lalbaghReads._id,
      likes: [demoUser._id],
      readTime: '3 min read',
      comments: [
        {
          user: demoUser._id,
          userName: demoUser.name,
          userAvatar: demoUser.avatar,
          text: 'Loved reading this! Malleshwaram morning walks are truly unmatched.',
        },
      ],
    });

    await Blog.create({
      title: 'Top Startups to Watch in Bengaluru for 2025',
      excerpt: 'From Generative AI to Climate Tech, discover the most promising ventures emerging from Bengaluru’s dynamic tech ecosystem.',
      content: `As Bengaluru maintains its stronghold as the Silicon Valley of South Asia, an exciting new wave of startups is scaling up rapidly.

Key sectors leading this transformation include:
1. **Generative AI & Agentic Workflows**: Enterprise automation tools solving complex developer and operations challenges.
2. **CleanTech & EV Infrastructure**: Bengaluru-based battery tech and smart grid solutions.
3. **Fintech Innovation**: Cross-border payments and programmable finance.

With an unmatched density of engineering talent and venture networks, Bengaluru continues to set the benchmark for global tech entrepreneurship.`,
      coverImage: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=800&q=80',
      category: 'Tech & Startups',
      tags: ['Startups', 'Tech', 'AI', 'Bangalore'],
      author: demoUser._id,
      authorName: demoUser.name,
      community: techHub._id,
      likes: [adminUser._id],
      readTime: '4 min read',
      comments: [],
    });

    await Blog.create({
      title: 'Weekend Getaways from Bangalore: Hills, Coffee & Serenity',
      excerpt: 'Find out the best weekend travel destinations just a few hours away from Bangalore for a refreshing quick escape.',
      content: `Bangalore is geographically blessed with convenient access to the Western Ghats, ancient temple towns, and lush coffee estates.

Top picks for your next weekend trip:
- **Coorg (Kodagu)**: Misty hills, aroma of roasted coffee beans, and serene waterfalls.
- **Chikmagalur**: Hike the Mullayanagiri peak, the highest point in Karnataka.
- **Mysuru**: A deep dive into royal architecture, silk weaving, and historic grandeur.

Plan ahead, hit the NICE road early in the morning, and enjoy South India's scenic countryside.`,
      coverImage: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=800&q=80',
      category: 'Travel & Gateways',
      tags: ['Travel', 'Weekend', 'Karnataka', 'RoadTrip'],
      author: adminUser._id,
      authorName: adminUser.name,
      likes: [demoUser._id, adminUser._id],
      readTime: '3 min read',
      comments: [],
    });

    console.log('[Seeder] Created blogs.');

    // Create Events
    await Event.create({
      title: 'Bangalore Photography Expedition',
      description: 'Capture the essence of Bangalore through your lens. A guided photography tour across Cubbon Park, Vidhana Soudha, and historic KR Market.',
      location: 'Cubbon Park Main Gate, Bangalore',
      date: 'Saturday, 7:00 AM - 11:00 AM',
      image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=800&q=80',
      category: 'Photography',
      organizer: 'Photography Lovers BLR',
      galleryImages: [
        'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1570168007204-dfb528c6958f?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1566552881560-0be862a7c445?auto=format&fit=crop&w=600&q=80',
      ],
      registrations: [
        { name: 'Demo Explorer', email: 'demo@bangaloreexplore.com', user: demoUser._id },
      ],
    });

    await Event.create({
      title: "Heritage Walk: Bangalore's Historic Sites",
      description: 'Journey through centuries of history exploring Tipu Sultan\'s Summer Palace, Bangalore Fort, and heritage lanes with expert historians.',
      location: 'Tipu Sultan Summer Palace, KR City Market Area',
      date: 'Sunday, 8:30 AM - 12:00 PM',
      image: 'https://images.unsplash.com/photo-1596176530529-78163a4f7af2?auto=format&fit=crop&w=800&q=80',
      category: 'Heritage & History',
      organizer: 'Heritage Guild Bengaluru',
      galleryImages: [
        'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
        'https://images.unsplash.com/photo-1587474260584-136574528ed5?auto=format&fit=crop&w=600&q=80',
      ],
      registrations: [],
    });

    console.log('[Seeder] Created events.');
    console.log('✅ Database successfully seeded!');
    process.exit(0);
  } catch (error) {
    console.error('[Seeder Error]', error);
    process.exit(1);
  }
};

seedData();
