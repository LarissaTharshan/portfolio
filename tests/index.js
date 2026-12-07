import {runTests} from './runner.js';
import './runner.test.js';
import './projects.test.js';
import './timeline.test.js';
import './filter.test.js';
import './i18n.test.js';
import './i18n-dom.test.js';
import './storage.test.js';
import './theme.test.js';
import './skills.test.js';
import './data.test.js';

runTests(document.getElementById('test-output'));
