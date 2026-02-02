import React from 'react';
import { User, Shield, Settings, Star } from 'lucide-react';
import { cn } from '../lib/utils';

export function UserAvatar({ user, className, size = "md" }) {
    if (!user) return null;

    const sizes = {
        sm: "w-8 h-8 rounded-xl",
        md: "w-12 h-12 rounded-2xl",
        lg: "w-32 h-32 rounded-[2.5rem]",
        xl: "w-40 h-40 rounded-[3rem]"
    };

    const iconSizes = {
        sm: "w-4 h-4",
        md: "w-6 h-6",
        lg: "w-16 h-16",
        xl: "w-20 h-20"
    };

    const badgeSizes = {
        sm: "p-0.5",
        md: "p-1",
        lg: "p-2",
        xl: "p-2.5"
    };

    const defaultURLs = [
        "https://cdn-icons-png.flaticon.com/512/3135/3135715.png",
        "https://cdn-icons-png.flaticon.com/512/3135/3135768.png",
        "https://cdn-icons-png.flaticon.com/512/847/847969.png",
        "https://www.example.com/default-photo.jpg"
    ];

    // For regular users, we count default images as "photos" to show the gender icons
    // For admins, we ignore default images to show the "A"/"SA" text instead
    const isDefault = defaultURLs.includes(user.photoUrl);
    const hasPhoto = !!user.photoUrl && (user.role === 'user' || !isDefault);

    // Role-based defaults for icon display if no photo
    const getRoleIcon = () => {
        if (user.role === 'superadmin') return (
            <div className="flex items-center justify-center font-display font-black tracking-tighter text-primary">
                <span className={cn(size === 'sm' ? 'text-[10px]' : size === 'md' ? 'text-sm' : 'text-4xl')}>SA</span>
            </div>
        );
        if (user.role === 'admin') return (
            <div className="flex items-center justify-center font-display font-bold text-accent">
                <span className={cn(size === 'sm' ? 'text-xs' : size === 'md' ? 'text-base' : 'text-5xl')}>A</span>
            </div>
        );
        return <User className={iconSizes[size]} />;
    };

    // Role-based badges
    const renderBadge = () => {
        if (user.role === 'superadmin') {
            return (
                <div className={cn(
                    "absolute -bottom-1 -right-1 bg-primary text-white rounded-lg shadow-lg border-2 border-white flex items-center justify-center",
                    badgeSizes[size]
                )}>
                    <Star className="w-3 h-3 fill-accent text-accent" />
                </div>
            );
        }
        if (user.role === 'admin') {
            return (
                <div className={cn(
                    "absolute -bottom-1 -right-1 bg-accent text-white rounded-lg shadow-lg border-2 border-white flex items-center justify-center",
                    badgeSizes[size]
                )}>
                    <Settings className="w-3 h-3 text-white" />
                </div>
            );
        }
        return null;
    };

    return (
        <div className={cn("relative flex-shrink-0", className)}>
            <div className={cn(
                "flex items-center justify-center overflow-hidden border-2 border-white shadow-sm transition-all duration-300",
                sizes[size],
                !hasPhoto && user.role === 'superadmin' && "bg-gradient-to-br from-slate-100 to-slate-300 shadow-inner",
                !hasPhoto && user.role === 'admin' && "bg-gradient-to-br from-amber-50 to-amber-200 shadow-inner",
                !hasPhoto && user.role === 'user' && "bg-neutral-100 text-slate-400"
            )}>
                {hasPhoto ? (
                    <img
                        src={user.photoUrl}
                        alt={user.name}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = "https://cdn-icons-png.flaticon.com/512/847/847969.png";
                        }}
                    />
                ) : (
                    getRoleIcon()
                )}
            </div>
            {renderBadge()}
        </div>
    );
}
