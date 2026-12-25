import H2 from "../../../components/ui/H2";
import H3 from "../../../components/ui/H3";
import P from "../../../components/ui/P";

import { work_process_data } from "../data/workProcessData";

const MyWork = () => {
    return (
        <div className="work--container">
            <div className="section--header">
                <span className="section--header-eyebrow">How I Work</span>
                <H2
                    className="section--header-title"
                    children={<>From initial concept to a reliable, production-ready application.</>}
                />
            </div>
            <div className="timeline">
                {work_process_data.map((item) => (
                    <article className="step-card" key={item.id}>
                        <div className="step-num">{item.number}</div>

                        <H3 className="step-title" title={item.title} />

                        <P className="step-desc" title={item.description} />
                    </article>
                ))}
            </div>
        </div>
    );
};

export default MyWork;
