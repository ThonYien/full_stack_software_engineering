interface cohortMember{
    name: string;
    location: string;
    goals: string[];
    githubUrl: string;
}
const cohortMembers: cohortMember[] = [
    {
        name: "Thon Yien Thon",
        location: "Kakuma Refugee camp, Kenya",
        goals: ["Learn TypeScript", "Become a web developer", "Contribute to solving real-world problems"],
        githubUrl: "https://github.com/ThonYien"
    }
]
function introduce(member: cohortMember): string {
    return `Hello, my name is ${member.name}. I am from ${member.location}. My goals are: ${member.goals.join(", ")}.`;
}
console.log(introduce(cohortMembers[0]));