import React from 'react';
import styles from './Text.module.css';

type TextVariant = 'title' | 'timer' | 'matches' | 'completion-title' | 'completion-text';

interface TextProps {
  variant: TextVariant;
  children: React.ReactNode;
  className?: string;
}

export const Text: React.FC<TextProps> = ({ variant, children, className }) => {
  const getClassName = () => {
    switch (variant) {
      case 'title':
        return styles.title;
      case 'timer':
        return styles.timer;
      case 'matches':
        return styles.matches;
      case 'completion-title':
        return styles.completionTitle;
      case 'completion-text':
        return styles.completionText;
      default:
        return '';
    }
  };

  const Component = variant === 'title' || variant === 'completion-title' ? 'h1' : 'div';

  return (
    <Component className={`${getClassName()} ${className || ''}`}>
      {children}
    </Component>
  );
};