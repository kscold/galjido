import { MetadataRoute } from 'next';

/**
 * 동적 Sitemap 생성
 */
export default function sitemap(): MetadataRoute.Sitemap {
	const baseUrl = 'https://galjido.kscold.com';
	const currentDate = new Date();

	return [
		{
			url: baseUrl,
			lastModified: currentDate,
			changeFrequency: 'daily',
			priority: 1.0,
		},
		{
			url: `${baseUrl}/upload`,
			lastModified: currentDate,
			changeFrequency: 'weekly',
			priority: 0.9,
		},
		{
			url: `${baseUrl}/map`,
			lastModified: currentDate,
			changeFrequency: 'daily',
			priority: 0.9,
		},
		{
			url: `${baseUrl}/recommend`,
			lastModified: currentDate,
			changeFrequency: 'daily',
			priority: 0.9,
		},
		{
			url: `${baseUrl}/profile`,
			lastModified: currentDate,
			changeFrequency: 'weekly',
			priority: 0.7,
		},
		{
			url: `${baseUrl}/group`,
			lastModified: currentDate,
			changeFrequency: 'weekly',
			priority: 0.6,
		},
	];
}
