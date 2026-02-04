// Centralized utility for user profile handling
// Provides functions to generate avatar URLs (DiceBear Lorelei) and compute initials.

/**
 * Generate a DiceBear Lorelei avatar URL for a given user identifier.
 * @param userId - Unique identifier for the user (e.g., name or id).
 * @returns URL string pointing to the SVG avatar.
 */
export function getUserAvatarUrl(userId: string): string {
    // Use DiceBear Lorelei style avatars; seed ensures consistent avatar per user.
    const encoded = encodeURIComponent(userId);
    return `https://api.dicebear.com/7.x/lorelei/svg?seed=${encoded}`;
}

/**
 * Compute initials from a user's full name.
 * Returns up to two uppercase characters.
 * @param name - Full name string.
 */
export function getUserInitials(name: string): string {
    if (!name) return '';
    const parts = name.trim().split(/\s+/);
    const initials = parts.map(p => p[0] ?? '').join('').toUpperCase();
    return initials.slice(0, 2);
}
