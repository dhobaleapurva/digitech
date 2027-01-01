import { Link } from 'react-router-dom';
import { config } from '../config';
export default function Logo({ to = '/' }) {
  return <Link to={to} className="logo"><span aria-hidden="true">{config.name.slice(0, 1)}</span><b>{config.name}<small>{config.tagline}</small></b></Link>;
}
