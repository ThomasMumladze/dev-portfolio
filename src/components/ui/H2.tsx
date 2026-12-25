interface Props {
    children: any;
    className: string;
}

const H2 = (props: Props) => {
    const { children, className } = props;
    return <h2 className={className}>{children}</h2>;
};

export default H2;
