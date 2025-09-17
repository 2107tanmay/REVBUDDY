export const mockHotelData = {
  'marriott downtown': {
    name: 'Marriott Downtown Hotel',
    overallRating: 4.2,
    totalReviews: 2847,
    sources: [
      { name: 'TripAdvisor', rating: 4.1, reviewCount: 1245, trend: 'up' as const, logo: 'TA' },
      { name: 'Google Reviews', rating: 4.3, reviewCount: 892, trend: 'up' as const, logo: 'G' },
      { name: 'Booking.com', rating: 4.2, reviewCount: 456, trend: 'stable' as const, logo: 'B' },
      { name: 'Expedia', rating: 4.0, reviewCount: 254, trend: 'down' as const, logo: 'E' },
    ],
    sentiment: {
      positive: 1698,
      neutral: 854,
      negative: 295,
    },
    keyTopics: [
      { topic: 'Location', sentiment: 'positive' as const, mentions: 892 },
      { topic: 'Staff Service', sentiment: 'positive' as const, mentions: 756 },
      { topic: 'Room Cleanliness', sentiment: 'neutral' as const, mentions: 645 },
      { topic: 'WiFi Quality', sentiment: 'negative' as const, mentions: 432 },
      { topic: 'Breakfast', sentiment: 'negative' as const, mentions: 387 },
      { topic: 'Parking', sentiment: 'negative' as const, mentions: 298 },
    ],
    recommendations: [
      {
        category: 'Technology',
        priority: 'high' as const,
        title: 'Upgrade WiFi Infrastructure',
        description: 'Multiple reviews cite slow or unreliable internet. Consider upgrading to enterprise-grade WiFi with better coverage in all rooms.',
        impact: 'High - affects 67% of business travelers',
        effort: 'Medium - 2-3 weeks implementation'
      },
      {
        category: 'Food & Beverage',
        priority: 'high' as const,
        title: 'Revamp Breakfast Menu & Service',
        description: 'Guests consistently complain about limited breakfast options and slow service. Consider expanding menu and adding staff during peak hours.',
        impact: 'High - affects 43% of guests',
        effort: 'Medium - 1-2 weeks planning + training'
      },
      {
        category: 'Parking',
        priority: 'medium' as const,
        title: 'Improve Parking Communication',
        description: 'Many guests are frustrated with parking costs and availability. Better communicate parking options and consider partnerships with nearby facilities.',
        impact: 'Medium - affects 31% of guests',
        effort: 'Low - immediate communication improvements'
      },
      {
        category: 'Housekeeping',
        priority: 'low' as const,
        title: 'Enhanced Room Cleaning Protocols',
        description: 'While generally positive, some guests note inconsistent cleaning standards. Implement quality checks and additional training.',
        impact: 'Medium - maintains high standards',
        effort: 'Low - training and protocols update'
      },
    ],
    trends: [
      { month: 'Jan 2024', rating: 4.0, reviewCount: 245 },
      { month: 'Feb 2024', rating: 4.1, reviewCount: 223 },
      { month: 'Mar 2024', rating: 4.0, reviewCount: 267 },
      { month: 'Apr 2024', rating: 4.2, reviewCount: 289 },
      { month: 'May 2024', rating: 4.1, reviewCount: 298 },
      { month: 'Jun 2024', rating: 4.3, reviewCount: 312 },
      { month: 'Jul 2024', rating: 4.2, reviewCount: 334 },
      { month: 'Aug 2024', rating: 4.4, reviewCount: 298 },
      { month: 'Sep 2024', rating: 4.3, reviewCount: 276 },
      { month: 'Oct 2024', rating: 4.2, reviewCount: 267 },
      { month: 'Nov 2024', rating: 4.1, reviewCount: 234 },
      { month: 'Dec 2024', rating: 4.2, reviewCount: 204 },
    ],
  },
  'hilton garden inn': {
    name: 'Hilton Garden Inn',
    overallRating: 4.4,
    totalReviews: 1923,
    sources: [
      { name: 'TripAdvisor', rating: 4.3, reviewCount: 834, trend: 'up' as const, logo: 'TA' },
      { name: 'Google Reviews', rating: 4.5, reviewCount: 567, trend: 'up' as const, logo: 'G' },
      { name: 'Booking.com', rating: 4.4, reviewCount: 345, trend: 'stable' as const, logo: 'B' },
      { name: 'Expedia', rating: 4.3, reviewCount: 177, trend: 'up' as const, logo: 'E' },
    ],
    sentiment: {
      positive: 1347,
      neutral: 461,
      negative: 115,
    },
    keyTopics: [
      { topic: 'Staff Service', sentiment: 'positive' as const, mentions: 756 },
      { topic: 'Room Quality', sentiment: 'positive' as const, mentions: 678 },
      { topic: 'Breakfast', sentiment: 'positive' as const, mentions: 543 },
      { topic: 'Location', sentiment: 'positive' as const, mentions: 432 },
      { topic: 'Pool & Fitness', sentiment: 'neutral' as const, mentions: 298 },
      { topic: 'Parking', sentiment: 'negative' as const, mentions: 187 },
    ],
    recommendations: [
      {
        category: 'Amenities',
        priority: 'medium' as const,
        title: 'Upgrade Pool & Fitness Facilities',
        description: 'While not negative, guests feel the pool and fitness areas could be more modern and better maintained.',
        impact: 'Medium - enhances guest experience',
        effort: 'High - significant renovation required'
      },
      {
        category: 'Parking',
        priority: 'medium' as const,
        title: 'Expand Parking Capacity',
        description: 'Some guests report difficulty finding parking during peak times. Consider adding more spaces or valet service.',
        impact: 'Medium - affects weekend guests',
        effort: 'High - construction required'
      },
      {
        category: 'Technology',
        priority: 'low' as const,
        title: 'Smart Room Features',
        description: 'Consider adding smart room controls and USB charging stations to stay competitive with newer hotels.',
        impact: 'Low - nice-to-have enhancement',
        effort: 'Medium - phased rollout possible'
      },
    ],
    trends: [
      { month: 'Jan 2024', rating: 4.2, reviewCount: 167 },
      { month: 'Feb 2024', rating: 4.3, reviewCount: 145 },
      { month: 'Mar 2024', rating: 4.3, reviewCount: 178 },
      { month: 'Apr 2024', rating: 4.4, reviewCount: 189 },
      { month: 'May 2024', rating: 4.4, reviewCount: 198 },
      { month: 'Jun 2024', rating: 4.5, reviewCount: 212 },
      { month: 'Jul 2024', rating: 4.4, reviewCount: 223 },
      { month: 'Aug 2024', rating: 4.5, reviewCount: 198 },
      { month: 'Sep 2024', rating: 4.4, reviewCount: 187 },
      { month: 'Oct 2024', rating: 4.4, reviewCount: 176 },
      { month: 'Nov 2024', rating: 4.3, reviewCount: 156 },
      { month: 'Dec 2024', rating: 4.4, reviewCount: 134 },
    ],
  },
};

export type HotelData = typeof mockHotelData[keyof typeof mockHotelData];