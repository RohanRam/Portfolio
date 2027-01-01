import React from 'react'

// ── Add your open source contributions at the BOTTOM of this array ──
// The list automatically displays newest (last) entry first.
const contributions = [
    {
        id: 1,
        repo: 'Sandipxg/GitBuddy',
        title: 'Add 3D tilt parallax to hero and repo buddy cards',
        description: 'PR #177 · Interactive card parallax across landing page and styles',
        date: 'Jan 2027',
        type: 'Merged',
        url: 'https://github.com/Sandipxg/GitBuddy/pull/177',
        color: '#8250df',
    },
    // ← add your next contribution here
]

const displayed = [...contributions].reverse()

function OpenSource() {
    return (
        <div className="education-section mt-4">
            <h3>Open Source Contributions</h3>

            <div className="oss-list mt-2">
                {displayed.map((item) => (
                    <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="oss-row"
                    >
                        <span
                            className="oss-glyph"
                            style={{ color: item.color }}
                            aria-hidden="true"
                        >
                            <i className='bx bx-git-pull-request'></i>
                        </span>

                        <div className="oss-body">
                            <div className="oss-top">
                                <span className="oss-repo">{item.repo}</span>
                                <span
                                    className="oss-status"
                                    style={{ color: item.color }}
                                >
                                    {item.type}
                                </span>
                            </div>
                            <h4 className="oss-title">{item.title}</h4>
                            {item.description && (
                                <p className="oss-desc">{item.description}</p>
                            )}
                        </div>

                        <div className="oss-side">
                            <span className="oss-date">{item.date}</span>
                            <i className='bx bx-up-arrow-alt oss-arrow'></i>
                        </div>
                    </a>
                ))}
            </div>
        </div>
    )
}

export default OpenSource
