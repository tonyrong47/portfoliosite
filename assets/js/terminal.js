// terminal.js

const terminalInput = document.getElementById('terminal-input');
const terminalOutput = document.getElementById('terminal-output');

const COMMANDS = {
    help: {
        description: 'List available commands',
        exec: () => {
            return [
                'help - List available commands',
                'skills - Show skills',
                'projects - Show project list',
                'experience - Show work experience',
                'contact - Show contact details',
                'resume - Download resume PDF',
                'clear - Clear the terminal'
            ];
        }
    },
    skills: {
        description: 'Display backend development skills',
        exec: () => {
            return [
                'Java - Expert (5+ years)',
                'Node.js - Advanced (4+ years)',
                'Databases: MySQL, PostgreSQL, MongoDB, Redis',
                'Cloud: AWS, Docker, Kubernetes',
                'CI/CD, Microservices Architecture'
            ];
        }
    },
    projects: {
        description: 'List featured projects',
        exec: () => {
            return [
                'E-Commerce Microservices API',
                'Real-time Chat Platform',
                'Task Management System',
                'Analytics Data Pipeline'
            ];
        }
    },
    experience: {
        description: 'Show professional experience',
        exec: () => {
            return [
                'Senior Backend Developer at Tech Solutions Inc. (2022-Present)',
                'Backend Developer at Digital Innovations Ltd. (2021-2022)',
                'Junior Backend Developer at StartupTech Co. (2020-2021)'
            ];
        }
    },
    contact: {
        description: 'Show contact information',
        exec: () => {
            return [
                'Email: your.email@example.com',
                'LinkedIn: linkedin.com/in/yourprofile',
                'GitHub: github.com/yourusername'
            ];
        }
    },
    resume: {
        description: 'Download resume',
        exec: () => {
            window.open('/resume.pdf', '_blank');
            return ['Opening resume PDF...'];
        }
    },
    clear: {
        description: 'Clear the terminal screen',
        exec: () => {
            terminalOutput.innerHTML = '';
            return [];
        }
    }
};

function printToTerminal(lines) {
    lines.forEach(line => {
        const div = document.createElement('div');
        div.textContent = line;
        terminalOutput.appendChild(div);
    });
    terminalOutput.scrollTop = terminalOutput.scrollHeight;
}

function executeCommand(input) {
    if(!input) return;
    const command = input.toLowerCase().trim();

    if(COMMANDS[command]) {
        const output = COMMANDS[command].exec();
        if(output.length > 0) {
            printToTerminal(output);
        }
    } else {
        printToTerminal([`Command not found: ${input}`, "Type 'help' for a list of commands."]);
    }
}

// Event listener
terminalInput.addEventListener('keydown', e => {
    if(e.key === 'Enter') {
        const input = terminalInput.value.trim();
        if(input.length === 0) return;
        printToTerminal([`$ ${input}`]);
        executeCommand(input);
        terminalInput.value = '';
    }
});

// Expose clear and help to terminal buttons
function clearTerminal() {
    terminalOutput.innerHTML = '';
}

function showHelp() {
    executeCommand('help');
}

window.executeCommand = executeCommand;
window.clearTerminal = clearTerminal;
window.showHelp = showHelp;
