interface Props {
    title: string;
    className?: string;
}

const P = (props: Props) => {
    const { className, title } = props;
    return <p className={className}>{title}</p>;
};

export default P;
