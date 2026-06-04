// async.js

// FAKE DATABASE

const studentDatabase = [
    { id: 1, firstName: 'Azwihangwisi', lastName: 'Mulaudzi', email: 'azwi@gmail.com', course: 'Web Development', age: 22 },
    { id: 2, firstName: 'Thabo', lastName: 'Mokoena', email: 'thabo@gmail.com', course: 'Data Science', age: 25 },
    { id: 3, firstName: 'Mpho', lastName: 'Mudau', email: 'mpho@gmail.com', course: 'Cyber Security', age: 21 },
    { id: 4, firstName: 'Naledi', lastName: 'Khumalo', email: 'naledi@gmail.com', course: 'Cloud Computing', age: 24 },
    { id: 5, firstName: 'Sipho', lastName: 'Nkosi', email: 'sipho@gmail.com', course: 'Mobile Development', age: 23 },
];

// Sync


function showSteps() {
    console.log('Step-1 - The function is starting');
    console.log('Step-2 - The Process is in action');
    console.log('Step-3 - The function reached the final stage');
}

showSteps();


// setTimeout 


function getAllStudents() {
    console.log('Fetching students... please wait 3 seconds');

    setTimeout(function() {
        console.log('All students from the database:');

        // loop through each student and display them
        for (var i = 0; i < studentDatabase.length; i++) {
            var student = studentDatabase[i];
            console.log('ID: ' + student.id + ' | Name: ' + student.firstName + ' ' + student.lastName + ' | Course: ' + student.course + ' | Age: ' + student.age);
        }
    }, 3000);
}

getAllStudents();


// Extra Async work from class 

function getUserProfile(userId) {
    return new Promise(function(resolve, reject) {
        setTimeout(function() {
            // find the student matching the id
            var found = studentDatabase.find(function(s) { return s.id === userId });

            if (found) {
                resolve({ username: found.firstName, role: 'student' });
            } else {
                reject(new Error('userId is not defined'));
            }
        }, 1000);
    });
}

function getTasks() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve(['Complete HTML task', 'Submit async.js', 'Review DOM notes']);
        }, 500);
    });
}

function getFacility() {
    return new Promise(function(resolve) {
        setTimeout(function() {
            resolve('CodeTribe Johannesburg');
        }, 500)
    });
}

// sequential version - one after the other
async function getAllData(userId) {
    try {
        console.log('The async function is starting');

        const profile = await getUserProfile(userId);
        console.log('profile loaded', profile.username, profile.role);

        const tasks = await getTasks();
        const facility = await getFacility();

        return { profile, tasks, facility };

    } catch (error) {
        console.log('failed to get the data: ' + error.message);
    }
}

// parallel version using Promise.all
async function getAllDataParallel(userId) {
    try {
        console.log('The async function is starting');

        const profile = await getUserProfile(userId);
        console.log('profile loaded', profile.username, profile.role);

        const [tasks, facility] = await Promise.all([
            getTasks(),
            getFacility()
        ])
        console.log('task and facility is invoked concurrently');

        return { profile, tasks, facility }

    } catch (error) {
        console.log('failed to get the data: ' + error.message);
    }
}

// run the functions
async function runAllFunctions() {
    //await getAllData(101)
    await getAllDataParallel(1);
}

runAllFunctions();
