const chalk = require('chalk');

function printReport(fileName, report) {
    console.log(\`\\n🔍 Kube-Lint Report for: \${chalk.cyan(fileName)}\\n\`);
    
    // Grade Color
    let gradeStr = chalk.bold(report.grade);
    if (['A', 'B'].includes(report.grade)) gradeStr = chalk.green.bold(report.grade);
    else if (report.grade === 'C') gradeStr = chalk.yellow.bold(report.grade);
    else gradeStr = chalk.red.bold(report.grade);

    console.log(\`Grade: \${gradeStr} (\${report.score}/100)\`);
    console.log(chalk.gray('-'.repeat(40)));

    if (report.issues && report.issues.length > 0) {
        console.log(chalk.bold("\\nFound Issues:"));
        report.issues.forEach((issue, i) => {
            console.log(chalk.yellow(\`  \${i + 1}. \${issue}\`));
        });
        console.log("\\n" + chalk.red.bold("Action Required:") + " Update your YAML manifests before deploying to production.\\n");
    } else {
        console.log(chalk.green.bold("\\n✅ All best practices met! Ready for production.\\n"));
    }
}

module.exports = { printReport };
