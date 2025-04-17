module.exports = {
	apps: [
	  {
		name: "onegrove",
		script: "node_modules/next/dist/bin/next",
		args: "start -p 3001",
		cwd: "/var/webapps/onegrove-front",
		instances: "max",
		exec_mode: "cluster"
	  }
	]
  }