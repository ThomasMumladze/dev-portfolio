// ========== props interface ========== //
interface Props {
    title: string;
    className?: string;
}
const H3 = (props: Props) => {
    const { className, title } = props;

    return <h3 className={className}>{title}</h3>;
};

export default H3;
