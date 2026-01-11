exports.generate = async (url, type) => {
    let fakeBacklinks = [
        {
            site: "example-web2.com",
            status: "created",
            backlink: `${url}/web2-post`
        },
        {
            site: "example-profile.com",
            status: "created",
            backlink: `${url}/profile-created`
        }
    ];

    return {
        website: url,
        type,
        total: fakeBacklinks.length,
        backlinks: fakeBacklinks
    };
};
