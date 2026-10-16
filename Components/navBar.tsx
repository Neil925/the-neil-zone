'use client';
import {useState} from 'react';
import {MenuItem} from "@/types/menuItem";

export function NavBar({ items }: { items: MenuItem[] }) {
    const [activeMenu, setActiveMenu] = useState<string | null>(null);

    const toggleMenu = (menuId: string) => {
        setActiveMenu(prev => prev === menuId ? null : menuId);
    };

    return (
        <nav className="bg-black text-white shadow-md">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <div className="flex items-center">
                        <div className="text-xl font-bold text-indigo-600">The Neil Zone</div>
                    </div>

                    <div className="flex items-center">
                        <div className="hidden md:block">
                            <div className="flex space-x-4">
                                {items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="group"
                                        onClick={() => item.href ? window.location.href = item.href : toggleMenu(item.id)}
                                    >
                                        <div className="flex items-center px-3 py-2 text-sm font-medium rounded-md hover:bg-gray-100 cursor-pointer">
                                            {item.icon && <span className="mr-2">{item.icon}</span>}
                                            <span>{item.label}</span>
                                            {item.children && (
                                                <svg className="ml-1 h-4 w-4 text-gray-400 group-hover:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                                </svg>
                                            )}
                                        </div>

                                        {item.children && (
                                            <div
                                                className="absolute top-full left-0 mt-1 w-48 rounded-md shadow-lg bg-white ring-1 ring-black ring-opacity-5 z-10"
                                                style={{ display: activeMenu === item.id ? 'block' : 'none' }}
                                            >
                                                {item.children.map((child) => (
                                                    <div
                                                        key={child.id}
                                                        className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 cursor-pointer"
                                                        onClick={() => window.location.href = child.href!}
                                                    >
                                                        {child.icon && <span className="mr-2">{child.icon}</span>}
                                                        <span>{child.label}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
}