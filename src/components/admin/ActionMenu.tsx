"use client";
import React, { useRef, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export interface ActionMenuItem {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  href?: string;
  variant?: 'default' | 'danger';
  active?: boolean;
}

interface ActionMenuProps {
  isOpen: boolean;
  onClose: () => void;
  items: ActionMenuItem[];
  className?: string;
}

export default function ActionMenu({ isOpen, onClose, items, className }: ActionMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    }
    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div 
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.95, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 10 }}
          className={`absolute z-50 min-w-48 bg-card border border-border rounded-2xl shadow-2xl p-2 overflow-hidden ${className || ''}`}
        >
          <div className="space-y-1">
            {items.map((item, index) => {
              const content = (
                <>
                  {item.icon}
                  <span className="text-sm font-medium">{item.label}</span>
                </>
              );

              const baseClass = `flex items-center gap-3 px-4 py-3 rounded-xl transition-all w-full text-left`;
              const variantClass = item.variant === 'danger' 
                ? 'text-red-500 hover:bg-red-500/10' 
                : item.active 
                  ? 'bg-primary/10 text-primary' 
                  : 'text-muted-foreground hover:bg-muted hover:text-foreground';

              if (item.href) {
                return (
                  <Link 
                    key={index}
                    href={item.href}
                    onClick={() => {
                      item.onClick?.();
                      onClose();
                    }}
                    className={`${baseClass} ${variantClass}`}
                  >
                    {content}
                  </Link>
                );
              }

              return (
                <button
                  key={index}
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    item.onClick?.();
                    onClose();
                  }}
                  className={`${baseClass} ${variantClass}`}
                >
                  {content}
                </button>
              );
            })}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
