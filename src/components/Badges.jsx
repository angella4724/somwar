// 작은 표시들: 등급, 가치 변동
import { GRADES } from '../data/dolls';

export function GradeBadge({ grade }) {
  return <span className={`badge grade-${grade}`}>{GRADES[grade]}</span>;
}

export function TrendBadge({ trend }) {
  if (!trend) return null;
  return <span className={`badge trend ${trend}`}>가치 {trend === 'up' ? '상승' : '하락'}</span>;
}
