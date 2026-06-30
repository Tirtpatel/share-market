import { LocalDatabase } from '../../database/db.js';

const db = new LocalDatabase();

export function renderLearn(container) {
    const courses = db.getCourses();

    function showCoursesList() {
        container.innerHTML = `
            <div style="margin-bottom: 32px;">
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 8px;">Education Academy</h1>
                <p style="color: var(--text-secondary);">Select an educational course track to master technical structures and portfolio theory.</p>
            </div>

            <div class="learn-grid">
                ${courses.map(course => `
                    <div class="card course-card" data-id="${course.id}">
                        <div class="meta">
                            <span>COURSE</span>
                            <span>Level: ${course.level}</span>
                        </div>
                        <h3 style="font-family: var(--font-heading); margin-bottom: 12px; font-size: 1.25rem; color: var(--color-info);">${course.title}</h3>
                        <p style="color: var(--text-secondary); font-size: 0.85rem; line-height: 1.4; margin-bottom: 20px;">
                            ${course.description}
                        </p>
                        <span style="color: var(--color-primary); font-size: 0.85rem; font-weight: 600; display: inline-flex; align-items: center; gap: 4px;">
                            Start Syllabus <i data-lucide="arrow-right" style="width: 14px; height: 14px;"></i>
                        </span>
                    </div>
                `).join('')}
            </div>
        `;

        lucide.createIcons();

        // Click events to load course syllabus
        container.querySelectorAll('.course-card').forEach(card => {
            card.addEventListener('click', () => {
                const courseId = Number(card.getAttribute('data-id'));
                const course = courses.find(c => c.id === courseId);
                if (course) {
                    showCourseSyllabus(course);
                }
            });
        });
    }

    function showCourseSyllabus(course) {
        const lessons = db.getLessons(course.id);

        container.innerHTML = `
            <div style="margin-bottom: 24px; display: flex; gap: 12px; align-items: center;">
                <button class="btn btn-secondary" id="backToCoursesBtn" style="padding: 6px 12px; font-size: 0.8rem;">
                    <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back to Academy
                </button>
            </div>

            <div style="margin-bottom: 32px;">
                <h1 style="font-family: var(--font-heading); font-size: 2rem; margin-bottom: 8px;">${course.title}</h1>
                <p style="color: var(--text-secondary);">${course.description}</p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 16px; max-width: 700px;">
                ${lessons.map(lesson => `
                    <div class="card lesson-row-card" data-id="${lesson.id}" style="cursor: pointer; display: flex; justify-content: space-between; align-items: center; padding: 20px;">
                        <div>
                            <span style="font-size: 0.75rem; color: var(--color-primary); font-weight: 700; text-transform: uppercase;">
                                Lesson ${lesson.sequenceOrder}
                            </span>
                            <h3 style="font-family: var(--font-heading); font-size: 1.1rem; margin-top: 4px; margin-bottom: 0;">
                                ${lesson.title}
                            </h3>
                        </div>
                        <div style="display: flex; align-items: center; gap: 12px; color: var(--text-muted); font-size: 0.85rem;">
                            <span>${lesson.readTime}</span>
                            <i data-lucide="play-circle" style="color: var(--color-info); width: 24px; height: 24px;"></i>
                        </div>
                    </div>
                `).join('')}
            </div>
        `;

        lucide.createIcons();

        document.getElementById('backToCoursesBtn').addEventListener('click', showCoursesList);

        // Click events to open lesson reader
        container.querySelectorAll('.lesson-row-card').forEach(card => {
            card.addEventListener('click', () => {
                const lessonId = Number(card.getAttribute('data-id'));
                const lesson = lessons.find(l => l.id === lessonId);
                if (lesson) {
                    showLessonContent(course, lesson);
                }
            });
        });
    }

    function showLessonContent(course, lesson) {
        container.innerHTML = `
            <div style="margin-bottom: 24px;">
                <button class="btn btn-secondary" id="backToSyllabusBtn" style="padding: 6px 12px; font-size: 0.8rem;">
                    <i data-lucide="arrow-left" style="width: 14px; height: 14px;"></i> Back to Syllabus
                </button>
            </div>

            <div class="card" style="max-width: 800px; margin: 0 auto; padding: 40px;">
                <div style="display: flex; gap: 12px; font-size: 0.8rem; color: var(--text-muted); text-transform: uppercase; font-weight: 600; margin-bottom: 16px;">
                    <span>${course.title}</span>
                    <span>•</span>
                    <span>Lesson ${lesson.sequenceOrder}</span>
                    <span>•</span>
                    <span>Estimated time: ${lesson.readTime}</span>
                </div>
                
                <h1 style="font-family: var(--font-heading); font-size: 2.2rem; margin-bottom: 24px;">${lesson.title}</h1>
                
                <div style="font-size: 1rem; line-height: 1.7; color: var(--text-primary);">
                    <p style="margin-bottom: 20px;">${lesson.content}</p>
                    <p style="margin-bottom: 20px;">
                        Technical indicator markers can help guide decisions, but they should never be evaluated in isolation. 
                        Best outcomes occur when momentum gauges (such as RSI) are cross-referenced with trend-following lines (such as EMA/SMA) 
                        and candlestick structural shifts (such as Bullish Engulfing or Hammer signals).
                    </p>
                    <div style="background-color: var(--bg-tertiary); border-left: 4px solid var(--color-primary); padding: 20px; border-radius: 4px; margin: 32px 0; font-style: italic; color: var(--text-secondary);">
                        "Successful trading centers around managing risk. Prioritize setting automated alert thresholds and protecting capital valuation rather than chasing breakout peaks."
                    </div>
                </div>
            </div>
        `;

        lucide.createIcons();

        document.getElementById('backToSyllabusBtn').addEventListener('click', () => {
            showCourseSyllabus(course);
        });
    }

    showCoursesList();
}
